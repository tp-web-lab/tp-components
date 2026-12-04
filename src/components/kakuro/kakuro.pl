:- use_module(library(clpfd)).

% -1 is a black square, 0 a white square, and [Down,Across] a clue.
example([
    [-1,[23,0],[30,0],-1,-1,[27,0],[12,0],[16,0]],
    [[0,16],0,0,-1,[17,24],0,0,0],
    [[0,17],0,0,[15,29],0,0,0,0],
    [[0,35],0,0,0,0,0,[12,0],-1],
    [-1,[0,7],0,0,[7,8],0,0,[7,0]],
    [-1,[11,0],[10,16],0,0,0,0,0],
    [[0,21],0,0,0,0,[0,5],0,0],
    [[0,6],0,0,0,-1,[0,3],0,0]
]).

% Each white square shares a variable between its across and down runs.
board_row([],[]) --> [].
board_row([0|Ts],[white(X)|Cs]) --> !, [X], board_row(Ts,Cs).
board_row([-1|Ts],[black|Cs]) --> !, board_row(Ts,Cs).
board_row([[D,A]|Ts],[clue(D,A)|Cs]) --> board_row(Ts,Cs).
board([],[]) --> [].
board([R|Rs],[C|Cs]) --> board_row(R,C), board(Rs,Cs).

line_runs([],_,[]).
line_runs([black|Tail],Axis,Runs) :- line_runs(Tail,Axis,Runs).
line_runs([clue(D,A)|Tail],Axis,Runs) :-
    (Axis=down -> Total=D ; Total=A),
    (Total=:=0 -> Runs=Rest, Remaining=Tail
    ; take_white(Tail,Cells,Remaining), Cells=[_,_|_], Runs=[run(Total,Cells)|Rest]),
    line_runs(Remaining,Axis,Rest).
take_white([white(X)|Tail],[X|Xs],Rest) :- !, take_white(Tail,Xs,Rest).
take_white(Rest,[],Rest).
runs(Axis,Line,Runs) :- line_runs(Line,Axis,Runs).

constrain(run(Total,Cells)) :- all_distinct(Cells), sum(Cells,#=,Total).
candidate(P,Stage,S) :-
    phrase(board(P,Rows),S), S ins 1..9, transpose(Rows,Columns),
    maplist(runs(across),Rows,Horizontal), append(Horizontal,H), maplist(constrain,H),
    maplist(runs(down),Columns,Vertical),
    append(Earlier,[Seventh,Eighth],Vertical), append(Earlier,V), maplist(constrain,V),
    (Stage >= 2 -> maplist(constrain,Seventh) ; true),
    (Stage >= 3 -> maplist(constrain,Eighth) ; true), labeling([ff],S).

solve(P,S) :- candidate(P,3,S).
stage_count(3).
generate(standard,P,S) :- example(P), once(solve(P,S)).
% Reflecting the digits (D becomes 10-D) preserves distinctness and uniqueness.
generate(complement,P,S) :-
    generate(standard,Base,Original), maplist(complement_digit,Original,S),
    phrase(board(Base,Rows),S), transpose(Rows,Columns),
    maplist(line_totals,Rows,Across), maplist(line_totals,Columns,DownCols),
    transpose(DownCols,Down), maplist(maplist(new_cell),Base,Down,Across,P).
complement_digit(X,Y) :- Y is 10-X.
line_totals([],[]).
line_totals([clue(_,_)|Tail],[Sum|Sums]) :- !,
    take_white(Tail,Digits,_), sum_list(Digits,Sum), line_totals(Tail,Sums).
line_totals([_|Tail],[0|Sums]) :- line_totals(Tail,Sums).
new_cell([_,_],D,A,[D,A]) :- !.
new_cell(Cell,_,_,Cell).
