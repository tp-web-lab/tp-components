:- use_module(library(clpfd)).
:- use_module(library(random)).

% Words are written as strings. Digits follow alphabetical letter order.
example(["I","BB","ILL"]).
preset(one, ["ONE","ONE","TWO"]).
preset(eat, ["EAT","THAT","APPLE"]).
preset(send, ["SEND","MORE","MONEY"]).
preset(cross, ["CROSS","ROADS","DANGER"]).
preset(forty, ["FORTY","TEN","TEN","SIXTY"]).

% The first addition admits several answers. These two clues make the play board unique.
play_preset(one, P, S, ["E","N"]) :- !,
    preset(one,P), letters(P,Letters), same_length(Letters,S),
    letter_digit(Letters,S,'E',1), letter_digit(Letters,S,'N',3), solve(P,S).
play_preset(Kind, P, S, []) :- preset(Kind,P), once(solve(P,S)).

letters(Words, Letters) :- maplist(string_chars, Words, Chars), append(Chars, All), sort(All, Letters).
word_digits(Letters, Digits, Word, Values) :-
    string_chars(Word, Chars), maplist(letter_digit(Letters,Digits),Chars,Values),
    ( Values = [First,_|_] -> First #\= 0 ; true ).
letter_digit(Letters, Digits, C, D) :- nth1(I,Letters,C), nth1(I,Digits,D).
% Add from right to left, propagating each carry into the next column.
column_digit([], 0, []).
column_digit([D|Ds], D, Ds).
addition([], Addends, Carry) :- maplist(=([]), Addends), Carry #= 0.
addition([D|Ds], Addends, Carry) :-
    maplist(column_digit, Addends, Units, Rest), sum(Units,#=,Sum),
    Sum + Carry #= D + 10*Next, addition(Ds,Rest,Next).

candidate(Words, Stage, Digits) :-
    letters(Words,Letters), same_length(Letters,Digits), length(Digits,N), N =< 10,
    Digits ins 0..9, all_distinct(Digits),
    maplist(word_digits(Letters,Digits),Words,Values),
    ( Stage = 1 -> true
    ; maplist(reverse,Values,Reversed), append(Addends,[Total],Reversed),
      ( Stage = 2 -> maplist(column_digit,Addends,Units,_), sum(Units,#=,Sum),
                     Total=[Last|_], Sum mod 10 #= Last,
                     term_variables([Last|Units],UnitVars), labeling([ff],UnitVars)
      ; addition(Total,Addends,0) )
    ),
    labeling([ff],Digits).

% Probe one digit at a time instead of collecting millions of partial assignments.
partial_options(P, Stage, Options) :-
    letters(P,Letters), length(Letters,N),
    findall(Values,(between(1,N,I),findall(D,(between(0,9,D),length(S,N),
            nth1(I,S,D),once(candidate(P,Stage,S))),Values)),Options).
% Once the units are fixed, count the ways to fill the remaining letters.
% Each remaining leading letter excludes the assignments that give it zero.
arrangements(_, 0, 1) :- !.
arrangements(N, K, Count) :-
    N1 is N-1, K1 is K-1, arrangements(N1,K1,Rest), Count is N*Rest.

partial_units(1, _, [], []).
partial_units(2, Words, Units, Digits) :-
    maplist(last,Words,Ends), sort(Ends,Units), same_length(Units,Digits),
    Digits ins 0..9, all_distinct(Digits),
    maplist(letter_digit(Units,Digits),Ends,Values), append(Addends,[Last],Values),
    sum(Addends,#=,Sum), Sum mod 10 #= Last, labeling([],Digits).

remaining_count(Words, Stage, Count) :-
    letters(Words,Letters), maplist(string_chars,Words,Chars),
    findall(H,member([H,_|_],Chars),Heads), sort(Heads,Leading),
    partial_units(Stage,Chars,Units,Digits),
    ( nth1(I,Digits,0) -> nth1(I,Units,Zero), \+ memberchk(Zero,Leading) ; true ),
    subtract(Letters,Units,Free), length(Free,K), length(Units,U), N is 10-U,
    arrangements(N,K,All), subtract(Leading,Units,FreeHeads), length(FreeHeads,L),
    ( (L =:= 0 ; memberchk(0,Digits)) -> Count = All
    ; N1 is N-1, K1 is K-1, arrangements(N1,K1,Bad), Count is All-L*Bad ).

preset_stage(P, Stage, Count, Options) :-
    ( Stage = 3 -> findall(S,solve(P,S),Solutions), length(Solutions,Count),
                   transpose(Solutions,Columns),maplist(sort,Columns,Options)
    ; aggregate_all(sum(N),remaining_count(P,Stage,N),Count), partial_options(P,Stage,Options)
    ).
solve(P,S) :- candidate(P,3,S).
stage_count(3).

generate(Kind,P,S) :-
    (Kind = short -> example(Base) ; Kind = long, Base = ["SEND","MORE","MONEY"]),
    letters(Base,Letters), string_chars("ABCDEFGHIJKLMNOPQRSTUVWXYZ",Alphabet),
    random_permutation(Alphabet,Shuffled),
    maplist(renamed(Letters,Shuffled),Base,P), once(solve(P,S)).
renamed(Letters,New,Word,Result) :-
    string_chars(Word,Cs), maplist(letter_digit(Letters,New),Cs,Rs), string_chars(Result,Rs).
