:- use_module(library(random)).

% The six colors follow the component palette: red, blue, green, yellow, orange, purple.
color(C) :- between(1,6,C).
code(S) :- code(4,S).
code(Size,S) :- between(4,6,Size), length(S,Size), maplist(color,S).
random_color(C) :- random_between(1,6,C).
new_code(S) :- new_code(4,S).
new_code(Size,S) :- between(4,6,Size), length(S,Size), maplist(random_color,S).

% Check hypothetical codes against the scores supplied by JavaScript.
exact([],[],0).
exact([X|Xs],[Y|Ys],N) :- exact(Xs,Ys,M), (X=Y -> N is M+1 ; N=M).
common([],_,0).
common([X|Xs],Ys,N) :-
    (selectchk(X,Ys,Rest) -> common(Xs,Rest,M), N is M+1 ; common(Xs,Ys,N)).
feedback(S,[Guess,E,P]) :- exact(S,Guess,E), common(S,Guess,N), P is N-E.
solve(History,S) :- solve(4,History,S).
solve(Size,History,S) :- code(Size,S), maplist(feedback(S),History).

% Return just one proposal per call. History contains [Guess,Exact,Misplaced] turns.
next_guess(History,Guess,Count) :- next_guess(4,History,Guess,Count).
opening(4,[1,1,2,2]).
opening(5,[1,1,2,2,3]).
opening(6,[1,1,2,2,3,3]).
next_guess(Size,[],Guess,Count) :- opening(Size,Guess), Count is 6^Size.
next_guess(Size,[Turn|Rest], Guess, Count) :-
    findall(S,solve(Size,[Turn|Rest],S),[Guess|Others]), length(Others,N), Count is N+1.
