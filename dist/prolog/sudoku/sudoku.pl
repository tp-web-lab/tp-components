:- use_module(library(clpfd)). % <1>
:- use_module(library(random)).

solve(Clues, Rows) :-
    maplist(maplist(cell), Clues, Rows), % <2>
    append(Rows, Cells), Cells ins 1..9, % <3>
    maplist(all_different, Rows), % <4>
    transpose(Rows, Columns), maplist(all_different, Columns), % <5>
    Rows = [A,B,C,D,E,F,G,H,I],
    boxes(A,B,C), boxes(D,E,F), boxes(G,H,I),
    labeling([ff], Cells). % <6>

cell(0, _) :- !. % <7>
cell(Digit, Digit).

boxes([], [], []).
boxes([A,B,C|As], [D,E,F|Bs], [G,H,I|Cs]) :-
    all_different([A,B,C,D,E,F,G,H,I]), boxes(As,Bs,Cs). % <8>

% Basic
challenge_grid([
    [0,6,0,0,0,0,0,7,4],
    [0,0,0,0,2,0,6,0,0],
    [0,0,9,0,5,0,3,0,0],
    [0,0,0,0,1,0,0,0,6],
    [5,4,0,0,0,0,0,0,7],
    [0,0,0,0,0,5,9,0,0],
    [2,1,0,0,0,8,0,0,5],
    [4,0,8,0,7,0,0,0,0],
    [0,0,0,4,9,0,0,0,0]
]).

% Intermediate
challenge_grid([
    [0,0,8,0,3,0,0,9,0],
    [2,0,0,0,0,0,5,0,0],
    [0,0,0,0,0,1,0,0,3],
    [0,7,0,0,0,9,8,1,0],
    [0,1,0,6,7,0,0,0,0],
    [0,9,5,4,0,0,0,0,0],
    [4,0,0,7,0,0,0,0,8],
    [1,0,0,0,0,0,2,0,0],
    [0,0,0,0,6,0,0,3,0]
]).

% Advanced
challenge_grid([
    [0,0,3,5,0,0,0,0,0],
    [5,1,9,2,0,0,0,3,0],
    [0,0,0,0,3,0,8,0,0],
    [0,8,0,1,0,0,0,0,0],
    [0,0,5,0,8,6,0,7,0],
    [0,0,0,0,0,0,4,0,5],
    [7,5,0,0,0,0,0,0,0],
    [0,0,0,3,0,0,5,0,0],
    [0,0,0,9,4,0,0,1,0]
]).

% Expert
challenge_grid([
    [7,0,0,0,0,1,6,0,0],
    [8,0,9,0,6,0,0,0,0],
    [0,0,1,4,0,0,0,0,0],
    [0,7,6,0,8,5,3,0,0],
    [0,0,0,0,0,0,0,0,0],
    [0,0,4,6,9,0,1,0,8],
    [0,0,0,7,0,0,0,0,3],
    [9,0,0,0,5,0,8,4,0],
    [0,0,0,0,1,8,5,0,0]
]).

challenge(Clues, Solution) :-
    challenge_grid(Clues), % <9>
    solve(Clues, Solution).

random_challenge(Clues, Solution) :-
    challenge_grid(Seed),
    random_permutation([1,2,3,4,5,6,7,8,9], Digits),
    maplist(maplist(rename_digit([0|Digits])), Seed, Clues), % <10>
    solve(Clues, Solution).

rename_digit(Digits, Old, New) :- nth0(Old, Digits, New).

% Count only as far as a second solution. Return the first completion for display.
solution_check(Clues, Count, First) :-
    once(findnsols(2, Rows, solve(Clues, Rows), Solutions)), % <11>
    length(Solutions, Count),
    (Solutions = [First|_] -> true ; First = []).

generate_puzzle(Target, Clues, Solution) :-
    integer(Target), between(17, 81, Target),
    findall(Grid, (challenge_grid(Grid), enough_blanks(Grid, Target)), Seeds),
    ( Seeds = [] -> minimal_seed(Seed, Completed)
    ; random_member(Seed, Seeds), once(solve(Seed, Completed)) ),
    extend_seed(Target, Seed, Completed, Clues, Solution).

extend_seed(Target, Seed, Completed, Clues, Solution) :-
    random_permutation([1,2,3,4,5,6,7,8,9], Digits),
    maplist(maplist(rename_digit([0|Digits])), Completed, Solution),
    append(Seed, Cells),
    findall(P, nth0(P, Cells, 0), Blanks), % <12>
    random_permutation(Blanks, Order),
    Hidden is 81 - Target, length(Removed, Hidden), once(append(Removed, _, Order)),
    foldl(clear_position, Removed, Solution, Clues). % <13>

enough_blanks(Grid, Target) :-
    append(Grid, Cells), include(=(0), Cells, Blanks),
    length(Blanks, N), N >= 81 - Target.

clear_position(P, Grid, Updated) :-
    R is P // 9, C is P mod 9,
    nth0(R, Grid, Row, OtherRows), nth0(C, Row, _, OtherCells),
    nth0(C, NewRow, 0, OtherCells), nth0(R, Updated, NewRow, OtherRows).

% A unique 17-clue seed also covers targets below the teaching examples.
minimal_seed([
    [0,0,0,0,0,0,0,1,0],
    [4,0,0,0,0,0,0,0,0],
    [0,2,0,0,0,0,0,0,0],
    [0,0,0,0,5,0,4,0,7],
    [0,0,8,0,0,0,3,0,0],
    [0,0,1,0,9,0,0,0,0],
    [3,0,0,4,0,0,2,0,0],
    [0,5,0,1,0,0,0,0,0],
    [0,0,0,8,0,6,0,0,0]
], [
    [6,9,3,7,8,4,5,1,2],
    [4,8,7,5,1,2,9,3,6],
    [1,2,5,9,6,3,8,7,4],
    [9,3,2,6,5,1,4,8,7],
    [5,6,8,2,4,7,3,9,1],
    [7,4,1,3,9,8,6,2,5],
    [3,1,9,4,7,5,2,6,8],
    [8,5,6,1,2,9,7,4,3],
    [2,7,4,8,3,6,1,5,9]
]).
