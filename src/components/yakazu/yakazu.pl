% Constraint solver and puzzle generation. See yakazu-steps.pl for logical deductions.
% White cells are listed in reading order. Black cells split horizontal and vertical runs.
:- use_module(library(clpfd)).
:- use_module(library(random)).

layout(standard, [".....#.#4", ".#.......", "#.3.#..#.", ".#.....4.", ".......5#", ".4.1.#1.#", "#.#......", "2..#2#...", ".#..#...."]).

% Four uniquely solvable clue layouts on the component outline.
% Query rated_layout(Level, Rows) to enumerate them in increasing difficulty.
layout(basic, [
    "25..1#.#4", ".#...46.3", "#1.2#1.#2",
    ".#5...74.", "126.438.#", "342.5#12#",
    "#.#.12563", ".31#2#..2", "1#2.#.431"
]).
layout(intermediate, [
    ".....#.#.", ".#.524..3", "#..2#..#2",
    ".#..3....", "1.6743..#", ".....#..#",
    "#.#412...", "..1#.#...", "1#..#2..1"
]).
layout(advanced, [
    ".....#9#4", ".#...4...", "#13.#.2#.",
    ".#...2..1", ".2......#", ".4...#12#",
    "#.#41..63", "...#.#...", "1#2.#.4.."
]).
layout(expert, [
    "2....#9#.", "1#.5.4.7.", "#...#..#2",
    ".#...27..", "12......#", ".....#..#",
    "#1#412...", "..1#2#...", "1#2.#..3."
]).

% Keep the original shorthand for the standard board.
layout(Rows) :- layout(standard,Rows).

rated_layout(Level,Rows) :- layout(Level,Rows), Level \== standard.

example(Level,P) :- rated_layout(Level,Rows), layout_clues(Rows,P).
example(P) :- layout(standard,Rows), layout_clues(Rows,P).

layout_clues(Rows,P) :-
    maplist(string_chars,Rows,Chars), append(Chars,All),
    exclude(=('#'),All,White), maplist(clue,White,P).
clue('.',0) :- !.
clue(Char,Digit) :- atom_number(Char,Digit).

% Thread the list of playable cells through the fixed board outline.
board_row(Row,Cells) --> { string_chars(Row,Chars) }, board_cells(Chars,Cells).
board_cells([],[]) --> [].
board_cells(['#'|Cs],[wall|Xs]) --> !, board_cells(Cs,Xs).
board_cells([_|Cs],[X|Xs]) --> [X], board_cells(Cs,Xs).

fixed(0,_) :- !.
fixed(X,X).
runs([],Run) :- valid_run(Run).
runs([X|Xs],Run) :-
    ( X == wall -> valid_run(Run), runs(Xs,[])
    ; runs(Xs,[X|Run]) ).
valid_run([]).
valid_run([_]).
valid_run([A,B|Rest]) :-
    Cells=[A,B|Rest], length(Cells,N), Cells ins 1..N, all_distinct(Cells).
line_runs(Line) :- runs(Line,[]).

candidate(P,Stage,S) :- layout(standard,Layout), candidate(Layout,P,Stage,S).
candidate(Layout,P,Stage,S) :-
    same_length(P,S), S ins 1..9, maplist(fixed,P,S),
    phrase(sequence_rows(Layout,Rows),S),
    maplist(line_runs,Rows), transpose(Rows,Columns),
    ( Stage = 1 -> length(First,8), append(First,_,Columns), maplist(line_runs,First)
    ; Stage = 2, maplist(line_runs,Columns) ),
    labeling([ff],S).
sequence_rows([],[]) --> [].
sequence_rows([Row|Rs],[Cells|Rest]) --> board_row(Row,Cells), sequence_rows(Rs,Rest).

solve(P,S) :- candidate(P,2,S).

% Solve from the visible clues. When several completions are possible, prefer
% one compatible with the hidden solution digits supplied by the author.
solve(Layout,Clues,Authored,S) :-
    once(candidate(Layout,Clues,2,First)),
    ( maplist(fixed,Authored,First) -> S=First
    ; candidate(Layout,Authored,2,S) ).


% Display one rated example per answer in the interactive console.
show_puzzle(Level) :-
    rated_layout(Level,Layout), layout_clues(Layout,P), solve(P,S),
    phrase(sequence_rows(Layout,SolvedRows),S),
    writeln('Puzzle               Solution'),
    maplist(show_yakazu_row,Layout,SolvedRows).

show_yakazu_row(LayoutRow,SolvedCells) :-
    string_chars(LayoutRow,Clues), atomic_list_concat(Clues,' ',Left),
    maplist(yakazu_symbol,SolvedCells,Symbols), atomic_list_concat(Symbols,' ',Right),
    format('~w    ~w~n',[Left,Right]).

yakazu_symbol(wall,'#') :- !.
yakazu_symbol(Digit,Digit).

stage_count(2).
% The component uses this authored completion for its board and help commands.
reference_solution(S) :-
    Rows=["25431#9#4","1#1524673","#132#12#2","2#5632741","12674385#",
          "34215#12#","#1#412563","231#2#312","1#21#2431"],
    maplist(string_chars,Rows,Chars), append(Chars,All), exclude(=('#'),All,White),
    maplist(atom_number,White,S).

generate(standard,P,S) :- example(P), reference_solution(S).
generate(extra,P,S) :-
    generate(standard,Base,S), findall(Alt,(solve(Base,Alt),Alt \== S),Others),
    findall(I,(nth0(I,Base,0),nth0(I,S,D),forall(member(A,Others),\+ nth0(I,A,D))),Choices),
    random_member(Pos,Choices),nth0(Pos,S,Digit),
    nth0(Pos,Base,0,Rest),nth0(Pos,P,Digit,Rest).


% Generate a symmetry of a rated board. Transform clues and walls together.
yakazu_variant(Rows,Layout) :-
    maplist(string_chars,Rows,Chars), random_between(0,7,K),
    ( K /\ 1 =:= 1 -> maplist(reverse,Chars,A) ; A=Chars ),
    ( K /\ 2 =:= 2 -> reverse(A,B) ; B=A ),
    ( K /\ 4 =:= 4 -> transpose(B,C) ; C=B ),
    maplist(string_chars,Layout,C).
