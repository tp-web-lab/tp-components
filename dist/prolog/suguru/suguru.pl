:- use_module(library(clpfd)).
:- use_module(library(random)).

% The tp-suguru example, in row order from a1 to g5. Zero marks an empty cell.
example([3,0,0,4,0,
         0,0,0,0,0,
         0,2,0,0,0,
         0,0,0,4,0,
         0,5,0,0,5,
         0,0,0,0,0,
         2,0,0,0,0]).

% Cell indices inside each of the component's nine outlines, counted from zero.
regions([[0,5,6,10,11], [1,2,7], [3,4,8,12,13], [9],
         [15,16,17,21,22], [14,18,19,23,24], [20,25,26,30,31],
         [27,28,29,32,33], [34]]).

fixed(0,_) :- !.
fixed(X,X).
cell(S,I,X) :- nth0(I,S,X).
region(S,Indices) :-
    maplist(cell(S),Indices,Cells), length(Cells,Size),
    Cells ins 1..Size, all_distinct(Cells).

neighbor_pair(Stage,I,J) :-
    between(0,34,I), between(0,34,J), I < J,
    R is J//5-I//5, C is abs(I mod 5-J mod 5),
    R =< 1, C =< 1,
    ( J < 25 -> true ; R+C =:= 1 -> Stage >= 2 ; Stage >= 3 ).
different(S,I-J) :- cell(S,I,A), cell(S,J,B), A #\= B.

candidate(P,Stage,S) :-
    length(S,35), maplist(fixed,P,S), regions(Regions), maplist(region(S),Regions),
    findall(I-J,neighbor_pair(Stage,I,J),Pairs), maplist(different(S),Pairs),
    labeling([ff],S).

stage_count(3).
solve(P,S) :- candidate(P,3,S).
generate(standard,P,S) :- example(P), once(solve(P,S)).
generate(extra,P,S) :-
    generate(standard,Base,S), findall(I,nth0(I,Base,0),Empty), random_member(Pos,Empty),
    nth0(Pos,S,D),nth0(Pos,Base,0,Rest),nth0(Pos,P,D,Rest).
