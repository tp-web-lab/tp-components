% These predicates combine the constraint solver and the teaching rules.
% The order is the same as the walkthrough: the hardest deduction sets the level.
logical_level(Clues, Level) :-
    rate_puzzle(Clues, Steps, 0), hardest_level(Steps, Level).

hardest_level(Steps, Level) :-
    ( memberchk([expert,_], Steps) -> Level = expert
    ; memberchk([advanced,_], Steps) -> Level = advanced
    ; memberchk([intermediate,_], Steps) -> Level = intermediate
    ; Level = basic ).

evaluate_puzzle(Clues, Count, First, Level, Steps, Remaining) :-
    solution_check(Clues, Count, First),
    ( Count =:= 1 -> rate_puzzle(Clues, Steps, Remaining),
      (Remaining =:= 0 -> hardest_level(Steps, Level) ; Level = unrated)
    ; Steps = [], Remaining = 0, Level = unrated ).

estimate_puzzle(Clues, Level) :- evaluate_puzzle(Clues, _, _, Level, _, _).

% An unbound level measures one draw. A requested level guides generation.
generate_puzzle(Target, Clues, Solution, Level) :-
    integer(Target), between(17, 81, Target),
    ( var(Level) ->
        generate_puzzle(Target, Clues, Solution),
        ( logical_level(Clues, Measured) -> Level = Measured ; Level = unrated )
    ; Level == basic ->
        minimal_seed(Seed, Completed), extend_seed(Target, Seed, Completed, Clues, Solution)
    ; memberchk(Level, [intermediate, advanced, expert, unrated]), Target < 80,
      ( rated_pattern(Level, Completed, Order), length(Order, Max), Target =< Max ->
          length(Givens, Target), append(Givens, _, Order),
          numlist(0, 80, All), subtract(All, Givens, Hidden),
          foldl(clear_position, Hidden, Completed, Original),
          random_permutation([1,2,3,4,5,6,7,8,9], Digits),
          maplist(maplist(rename_digit([0|Digits])), Original, Variant),
          % Digit order can change the first deduction. Fall back to the verified prefix.
          ( within_rating_budget(Variant, Level, 5000000) ->
              Clues = Variant, maplist(maplist(rename_digit([0|Digits])), Completed, Solution)
          ; Clues = Original, Solution = Completed )
      ; once((between(1, 6, _), generate_puzzle(Target, Clues, Solution),
              within_rating_budget(Clues, Level, 800000))) )
    ).

within_rating_budget(Clues, Level, Budget) :-
    call_with_inference_limit(
        (logical_level(Clues, Measured) -> Level = Measured ; Level = unrated),
        Budget, Result), Result \== inference_limit_exceeded.

create_target(any, Target, Clues, Solution) :- !, generate_puzzle(Target, Clues, Solution).
create_target(Level, Target, Clues, Solution) :- generate_puzzle(Target, Clues, Solution, Level).

% Try a freshly carved grid, then a digit permutation of the rated example.
% The original unique example guarantees a result without an unbounded search.
create_rated(Level, Seed, Clues, Solution) :-
    memberchk(Level-Target, [basic-36,intermediate-30,advanced-26,expert-24]),
    generate_puzzle(Target, Trial, Completed),
    ( logical_level(Trial, Level) -> Clues = Trial, Solution = Completed
    ; random_permutation([1,2,3,4,5,6,7,8,9], Digits),
      maplist(maplist(rename_digit([0|Digits])), Seed, Variant),
      (logical_level(Variant, Level) -> Clues = Variant ; Clues = Seed),
      once(solve(Clues, Solution)) ).

% Each prefix of 17 or more zero-based cell positions was checked with logical_level/2.
% The first 17 clues uniquely determine the solution; subsequent clues preserve it.
% Seed puzzles from Peter Norvig’s collection: https://norvig.com/top95.txt

% top95 puzzle 1
rated_pattern(intermediate, [
    [4,1,7,3,6,9,8,2,5],
    [6,3,2,1,5,8,9,4,7],
    [9,5,8,7,2,4,3,1,6],
    [8,2,5,4,3,7,1,6,9],
    [7,9,1,5,8,6,4,3,2],
    [3,4,6,9,1,2,7,5,8],
    [2,8,9,6,4,3,5,7,1],
    [5,7,3,2,9,1,6,8,4],
    [1,6,4,8,7,5,2,9,3]
], [
    0,6,8,10,21,28,34,40,42,49,57,59,
    61,63,66,72,74,1,2,3,4,5,7,9,
    11,12,13,14,19,22,23,25,29,30,31,32,
    33,38,41,44,46,47,50,54,58,60,62,65,
    68,75,77,78
]).

% top95 puzzle 5
rated_pattern(advanced, [
    [9,6,2,3,1,4,8,5,7],
    [1,3,4,5,8,7,2,6,9],
    [5,7,8,2,9,6,4,1,3],
    [8,4,7,9,6,2,5,3,1],
    [6,5,1,8,7,3,9,4,2],
    [3,2,9,1,4,5,7,8,6],
    [2,8,5,6,3,9,1,7,4],
    [7,9,3,4,5,1,6,2,8],
    [4,1,6,7,2,8,3,9,5]
], [
    4,5,10,15,19,30,34,36,38,52,54,60,
    62,67,69,75,77,1,2,3,6,8,9,11,
    14,16,21,24,25,26,29,33,35,40,41,42,
    43,44,45,51,53,57,58,59,61,63,65,71,
    73,74,78
]).

% top95 puzzle 4
rated_pattern(expert, [
    [4,8,7,3,1,2,6,9,5],
    [5,9,3,6,8,4,2,7,1],
    [1,2,6,5,9,7,3,8,4],
    [7,3,5,8,4,9,1,6,2],
    [9,1,4,2,6,5,8,3,7],
    [2,6,8,7,3,1,5,4,9],
    [8,5,1,4,7,6,9,2,3],
    [3,7,9,1,2,8,4,5,6],
    [6,4,2,9,5,3,7,1,8]
], [
    0,1,3,16,17,19,27,29,34,39,42,56,
    58,59,63,69,76,2,4,5,6,7,8,11,
    12,13,14,15,18,20,21,22,23,24,25,26,
    28,31,33,35,37,41,44,48,50,51,53,60,
    61,62,64,66,67,70,71,77,78,79,80
]).
