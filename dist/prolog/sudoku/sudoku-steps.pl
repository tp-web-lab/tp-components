% Each unit lists its empty cells as [position, candidates].
% Positions run from 1 (top left) to 81 (bottom right).
% Effects are [position, digit] placements or candidate removals.

unit_step(naked_single, Cells, [P], [[P,D]]) :-
    member([P,[D]], Cells). % <1>

unit_step(hidden_single, Cells, [P], [[P,D]]) :-
    between(1, 9, D),
    findall(Q, (member([Q,Ds], Cells), memberchk(D, Ds)), [P]), % <2>
    member([P,[_,_|_]], Cells).

unit_step(naked_pair, Cells, [P,Q], Effects) :-
    member([P,[A,B]], Cells),
    member([Q,[A,B]], Cells), P < Q, % <3>
    findall([T,D], (member([T,Ds], Cells), T =\= P, T =\= Q,
                    member(D, [A,B]), memberchk(D, Ds)), Effects),
    Effects = [_|_]. % <4>

unit_step(hidden_pair, Cells, [P,Q], Effects) :-
    between(1, 8, A), Min is A + 1, between(Min, 9, B),
    candidate_positions(Cells, A, [P,Q]),
    candidate_positions(Cells, B, [P,Q]), % <5>
    findall([T,D], (member(T, [P,Q]), member([T,Ds], Cells),
                    member(D, Ds), D =\= A, D =\= B), Effects),
    Effects = [_|_].

unit_step(naked_triple, Cells, [P,Q,R], Effects) :-
    triple_cell(Cells, P, X), triple_cell(Cells, Q, Y), P < Q,
    triple_cell(Cells, R, Z), Q < R,
    append([X,Y,Z], All), sort(All, Digits), length(Digits, 3), % <6>
    findall([T,D], (member([T,Ds], Cells), \+ memberchk(T, [P,Q,R]),
                    member(D, Digits), memberchk(D, Ds)), Effects),
    Effects = [_|_].

unit_step(hidden_triple, Cells, Witnesses, Effects) :-
    between(1, 7, A), B0 is A + 1, between(B0, 8, B),
    C0 is B + 1, between(C0, 9, C),
    Digits = [A,B,C],
    maplist(triple_positions(Cells), Digits, Groups),
    append(Groups, All), sort(All, Witnesses), length(Witnesses, 3), % <7>
    findall([P,D], (member(P, Witnesses), member([P,Ds], Cells),
                    member(D, Ds), \+ memberchk(D, Digits)), Effects),
    Effects = [_|_].

unit_step(pointing_pair, linked(Box, Line), Witnesses, Effects) :-
    locked_step(pointing_pair, Box, Line, Witnesses, Effects).

unit_step(box_line, linked(Line, Box), Witnesses, Effects) :-
    locked_step(box_line, Line, Box, Witnesses, Effects).

unit_step(x_wing, Fish, Witnesses, Effects) :-
    fish_step(2, Fish, Witnesses, Effects).

unit_step(swordfish, Fish, Witnesses, Effects) :-
    fish_step(3, Fish, Witnesses, Effects).

unit_step(jellyfish, Fish, Witnesses, Effects) :-
    fish_step(4, Fish, Witnesses, Effects).

unit_step(xy_wing, board(Cells), Witnesses, Effects) :-
    wing_step(xy_wing, Cells, Witnesses, Effects).

unit_step(xyz_wing, board(Cells), Witnesses, Effects) :-
    wing_step(xyz_wing, Cells, Witnesses, Effects).

unit_step(color_wrap, coloring(Units), [A,B], Effects) :-
    color_chain(Units, D, A, B),
    member(False, [A,B]),
    once((member(P, False), member(Q, False), P < Q, sees(P, Q))), % <16>
    findall([T,D], member(T, False), Effects).

unit_step(color_trap, coloring(Units), [A,B], Effects) :-
    color_chain(Units, D, A, B),
    length(Rows, 9), append(Rows, _, Units), append(Rows, Cells),
    findall([P,D], (member([P,Ds], Cells), memberchk(D, Ds),
                    outside_sees_color(P, A), outside_sees_color(P, B)), Effects), % <17>
    Effects = [_|_].

% Notes record an existing domain without changing the state of the puzzle.
unit_step(pencil_marks, notes(Cells), [P], Marks) :-
    member([P,Ds], Cells), findall([P,D], member(D, Ds), Marks).

unit_step(unique_rectangle, board(Cells), [P,Q,R,T], Effects) :-
    member([T,Roof], Cells), length(Roof, N), N > 2,
    member([P,[A,B]], Cells), same_row(P,T), P =\= T,
    member([Q,[A,B]], Cells), same_col(Q,T), Q =\= T,
    R is P + Q - T, memberchk([R,[A,B]], Cells),
    maplist(box_number, [P,Q,R,T], Blocks), sort(Blocks, [_,_]), % <18>
    memberchk(A, Roof), memberchk(B, Roof), Effects = [[T,A],[T,B]].

unit_step(bug_plus_one, bug(Units), [P], [[P,D]]) :-
    length(Rows, 9), append(Rows, _, Units), append(Rows, Cells),
    select([P,Triple], Cells, Rest), length(Triple, 3),
    forall(member([_,Pair], Rest), length(Pair, 2)), member(D, Triple),
    forall((member(Unit, Units), between(1,9,K)),
           (candidate_positions(Unit, K, Ps), length(Ps, Count),
            (K =:= D, memberchk(P, Ps) -> Count =:= 3 ; memberchk(Count, [0,2])))). % <19>

unit_step(forcing_chains, board(Cells), [Left,Right], [[T,V]]) :-
    member([P,[A,B]], Cells),
    trace_singles([[P,A]], Cells, First, ok),
    trace_singles([[P,B]], Cells, Second, ok),
    append(Left, _, First), last(Left, [T,V]), T =\= P,
    append(Right, _, Second), last(Right, [T,V]). % <20>

unit_step(nishio, board(Cells), [Trace,Dead], [[P,D]]) :-
    member([P,Ds], Cells), Ds = [_,_|_], member(D, Ds),
    trace_singles([[P,D]], Cells, Trace, dead(Dead)). % <21>

same_row(P,Q) :- (P-1)//9 =:= (Q-1)//9.
same_col(P,Q) :- (P-1) mod 9 =:= (Q-1) mod 9.
box_number(P,B) :- B is ((P-1)//27)*3 + ((P-1) mod 9)//3.

% Follow only singles caused by this assumption; record the reason for stopping.
trace_singles([], _, [], ok).
trace_singles([[P,D]|Queue], Cells, [[P,D]|Trace], Outcome) :-
    select([P,Ds], Cells, Others), memberchk(D, Ds),
    propagate_digit(Others, P, D, Next, Forced),
    ( member([Dead,[]], Next) -> Outcome = dead(Dead), Trace = []
    ; append(Queue, Forced, Pending), trace_singles(Pending, Next, Trace, Outcome)
    ).

propagate_digit([], _, _, [], []).
propagate_digit([[Q,Ds]|Rest], P, D, [[Q,Remaining]|Next], Forced) :-
    ( sees(P,Q), select(D, Ds, Remaining) ->
        ( Remaining = [Only] -> Forced = [[Q,Only]|Tail] ; Forced = Tail )
    ; Remaining = Ds, Forced = Tail
    ),
    propagate_digit(Rest, P, D, Next, Tail).

triple_positions(Cells, Digit, Positions) :-
    candidate_positions(Cells, Digit, Positions),
    length(Positions, Count), between(2, 3, Count).

candidate_positions(Cells, D, Positions) :-
    findall(P, (member([P,Ds], Cells), memberchk(D, Ds)), Positions).

triple_cell(Cells, P, Ds) :-
    member([P,Ds], Cells), length(Ds, N), between(2, 3, N).

next_step(Technique, Units, Index, Witnesses, Effects) :-
    next_step(Technique, Units, Index, _, Witnesses, Effects).

next_step(Technique, Units, Index, Index, Witnesses, Effects) :-
    nth1(Index, Units, Cells),
    unit_step(Technique, Cells, Witnesses, Effects).

next_step(Technique, Units, Source, Target, Witnesses, Effects) :-
    linked_units(Technique, Source, Target),
    nth1(Source, Units, From), nth1(Target, Units, To),
    unit_step(Technique, linked(From, To), Witnesses, Effects).

next_step(Technique, Units, Bases, Covers, Witnesses, Effects) :-
    member(Technique, [x_wing, swordfish, jellyfish]),
    between(0, 1, Axis), Offset is Axis * 9,
    findall(Line, (between(1, 9, N), I is Offset + N, nth1(I, Units, Line)), Lines),
    unit_step(Technique, fish(Axis, Lines, Bases, Covers), Witnesses, Effects).

next_step(Technique, Units, board, board, Witnesses, Effects) :-
    member(Technique, [xy_wing, xyz_wing, unique_rectangle, forcing_chains, nishio]),
    length(Rows, 9), append(Rows, _, Units), append(Rows, Cells),
    unit_step(Technique, board(Cells), Witnesses, Effects).

next_step(Technique, Units, coloring, coloring, Witnesses, Effects) :-
    member(Technique, [color_wrap, color_trap]),
    unit_step(Technique, coloring(Units), Witnesses, Effects).

next_step(bug_plus_one, Units, bug, bug, Witnesses, Effects) :-
    unit_step(bug_plus_one, bug(Units), Witnesses, Effects).

next_step(pencil_marks, Units, notes, notes, Witnesses, Effects) :-
    length(Rows, 9), append(Rows, _, Units), append(Rows, Cells),
    unit_step(pencil_marks, notes(Cells), Witnesses, Effects).

linked_units(pointing_pair, Box, Line) :- between(19, 27, Box), between(1, 18, Line).
linked_units(box_line, Line, Box) :- between(1, 18, Line), between(19, 27, Box).

locked_step(Technique, From, To, Witnesses, Effects) :-
    between(1, 9, D), candidate_positions(From, D, Witnesses),
    length(Witnesses, Count), locked_count(Technique, Count),
    forall(member(P, Witnesses), memberchk([P,_], To)), % <8>
    findall([T,D], (member([T,Ds], To), memberchk(D, Ds),
                    \+ memberchk(T, Witnesses)), Effects), % <9>
    Effects = [_|_].

locked_count(pointing_pair, 2).
locked_count(box_line, Count) :- between(2, 3, Count).

% Axis 0 searches rows; axis 1 searches columns. Unit IDs match next_step/6.
fish_step(Size, fish(Axis, Lines, Bases, Covers), Witnesses, Effects) :-
    between(1, 9, D),
    findall(line(Id, Ps, Cross),
            (nth1(I, Lines, Cells), candidate_positions(Cells, D, Ps),
             length(Ps, Count), between(2, Size, Count),
             Id is Axis * 9 + I, maplist(cross_unit(Axis), Ps, Cross)), Eligible),
    choose_lines(Size, Eligible, Selected), % <10>
    cover_units(Selected, Covers), length(Covers, Size), % <11>
    \+ smaller_fish(Selected, Size),
    findall(Id, member(line(Id, _, _), Selected), Bases),
    findall(P, (member(line(_, Ps, _), Selected), member(P, Ps)), Witnesses),
    findall([P,D], (member(Line, Lines), member([P,Ds], Line), memberchk(D, Ds),
                    cross_unit(Axis, P, C), memberchk(C, Covers),
                    \+ memberchk(P, Witnesses)), Effects), % <12>
    Effects = [_|_].

cross_unit(0, P, Column) :- Column is 10 + (P - 1) mod 9.
cross_unit(1, P, Row) :- Row is 1 + (P - 1) // 9.

choose_lines(0, _, []).
choose_lines(N, [Line|Rest], [Line|Chosen]) :-
    N > 0, M is N - 1, choose_lines(M, Rest, Chosen).
choose_lines(N, [_|Rest], Chosen) :-
    N > 0, choose_lines(N, Rest, Chosen).

cover_units(Lines, Units) :-
    findall(C, (member(line(_, _, Cross), Lines), member(C, Cross)), All),
    sort(All, Units).

smaller_fish(Selected, Size) :-
    Max is Size - 1, between(2, Max, N), choose_lines(N, Selected, Subset),
    cover_units(Subset, Covers), length(Covers, N).

wing_step(Technique, Cells, [Pivot, Left, Right], Effects) :-
    member([Pivot, Candidates], Cells),
    pivot_digits(Technique, Candidates, X, Y, Z),
    wing_cell(Cells, Pivot, X, Z, Left),
    wing_cell(Cells, Pivot, Y, Z, Right), % <13>
    \+ sees(Left, Right),
    findall([P,Z], (member([P,Ds], Cells), P =\= Pivot, memberchk(Z, Ds),
                    sees(P, Left), sees(P, Right),
                    pivot_visible(Technique, P, Pivot)), Effects), % <14>
    Effects = [_|_].

pivot_digits(xy_wing, [X,Y], X, Y, _).
pivot_digits(xyz_wing, Candidates, X, Y, Z) :-
    length(Candidates, 3), select(Z, Candidates, [X,Y]).

wing_cell(Cells, Pivot, Digit, Z, Wing) :-
    member([Wing,Pair], Cells), sees(Pivot, Wing),
    length(Pair, 2), select(Digit, Pair, [Z]).

pivot_visible(xy_wing, _, _).
pivot_visible(xyz_wing, P, Pivot) :- sees(P, Pivot).

sees(P, Q) :-
    P =\= Q,
    RowP is (P - 1) // 9, ColP is (P - 1) mod 9,
    RowQ is (Q - 1) // 9, ColQ is (Q - 1) mod 9,
    once((RowP =:= RowQ ; ColP =:= ColQ ;
          RowP // 3 =:= RowQ // 3, ColP // 3 =:= ColQ // 3)).

% For a given digit, exactly one endpoint of every strong link is true.
color_chain(Units, D, A, B) :-
    between(1, 9, D),
    findall(P-Q, (member(Unit, Units), candidate_positions(Unit, D, [P,Q])), Links), % <15>
    findall(P, member(P-_, Links), Starts), sort(Starts, Seeds),
    member(Seed, Seeds),
    color_walk([Seed-a], Links, [], Colored),
    findall(P, member(P-a, Colored), As), sort(As, A),
    findall(P, member(P-b, Colored), Bs), sort(Bs, B),
    append(A, B, Nodes), min_list(Nodes, Seed).

color_walk([], _, Colored, Colored).
color_walk([P-Color|Queue], Links, Seen, Colored) :-
    ( memberchk(P-Previous, Seen) ->
        Previous = Color, color_walk(Queue, Links, Seen, Colored)
    ; opposite(Color, Other),
      findall(Q-Other, (member(Link, Links), (Link = P-Q ; Link = Q-P)), Neighbors),
      append(Queue, Neighbors, Pending),
      color_walk(Pending, Links, [P-Color|Seen], Colored)
    ).

opposite(a, b).
opposite(b, a).

outside_sees_color(P, Color) :-
    \+ memberchk(P, Color), once((member(Q, Color), sees(P, Q))).

% Rate a puzzle after checking uniqueness (the rectangle and BUG rules require it).
% The result lists one named technique for each logical step, in play order.
rate_puzzle(Clues, Steps, Remaining) :-
    initial_units(Clues, Units),
    rating_steps(Units, Steps, Remaining).

initial_units(Clues, Units) :-
    append(Clues, Flat),
    findall([P,Ds], (nth1(P, Flat, 0),
        findall(D, (between(1,9,D), \+ (nth1(Q, Flat, D), sees(P,Q))), Ds)), Cells),
    findall(Unit, (between(1,27,I), include(in_unit(I), Cells, Unit)), Units).

% Replay the same ordered deductions as the evaluator, including eliminations.
walkthrough(Clues, Moves) :-
    initial_units(Clues, Units),
    walkthrough_moves(Units, Moves).

walkthrough_moves(Units, Moves) :-
    ( rated_move(Units, _, Move, Next) ->
        Moves = [Move|Rest], walkthrough_moves(Next, Rest)
    ; remaining_count(Units, 0), Moves = [] ).

in_unit(I, [P,_]) :-
    ( I =< 9 -> I =:= (P-1)//9 + 1
    ; I =< 18 -> I =:= (P-1) mod 9 + 10
    ; box_number(P,B), I =:= B + 19 ).

% Search the easier techniques first, then restart this order after each move.
rating_band(basic, [naked_single,hidden_single]).
rating_band(intermediate, [pointing_pair,box_line,naked_pair,hidden_pair,naked_triple,hidden_triple]).
rating_band(advanced, [x_wing,swordfish,jellyfish,xy_wing,xyz_wing,color_wrap,color_trap,unique_rectangle,bug_plus_one]).
rating_band(expert, [forcing_chains,nishio]).

rating_steps(Units, Steps, Remaining) :-
    ( rated_move(Units, Band, [T,_,_,_,_], Next) ->
        Steps = [[Band,T]|Rest], rating_steps(Next, Rest, Remaining)
    ; Steps = [], remaining_count(Units, Remaining) ).

remaining_count(Units, Count) :-
    length(Rows,9), append(Rows,_,Units), append(Rows,Empty), length(Empty,Count).

rated_move(Units, Band, [T,Index,Target,Witnesses,Effects], Next) :-
    once((rating_band(Band, Techniques), member(T, Techniques),
          next_step(T, Units, Index, Target, Witnesses, Effects))), % <22>
    ( memberchk(T,[naked_single,hidden_single,bug_plus_one,forcing_chains]) ->
        Effects = [[P,D]], maplist(place_in_unit(P,D), Units, Next)
    ; maplist(remove_from_unit(Effects), Units, Next) ).

place_in_unit(_, _, [], []).
place_in_unit(P, D, [[Q,Ds]|Cells], Updated) :-
    ( P =:= Q -> Updated = Tail
    ; Updated = [[Q,Next]|Tail],
      (sees(P,Q) -> delete(Ds,D,Next) ; Next = Ds)),
    place_in_unit(P, D, Cells, Tail).

remove_from_unit(Effects, Unit, Updated) :- maplist(remove_from_cell(Effects), Unit, Updated).
remove_from_cell(Effects, [P,Ds], [P,Next]) :-
    findall(D, (member(D,Ds), \+ memberchk([P,D],Effects)), Next).

% Compact playback moves; positions are one-based as in walkthrough/2.
replay_steps(Clues, Solution, Steps) :-
    initial_units(Clues, Units), append(Solution, Digits), replay_units(Units, Digits, Steps).
replay_units(Units, Digits, Steps) :-
    ( rated_move(Units, _, [Technique,_,_,_,Effects], Next),
      ( memberchk(Technique,[naked_single,hidden_single,bug_plus_one,forcing_chains]) ->
          Kind=place, forall(member([P,D],Effects),nth1(P,Digits,D))
      ; Kind=remove, forall(member([P,D],Effects),\+ nth1(P,Digits,D)) ) ->
        Steps=[[Technique,Kind,Effects]|Rest], replay_units(Next,Digits,Rest)
    ; length(Rows,9), append(Rows,_,Units), append(Rows,Empty),
      findall([search,place,[[P,D]]], (member([P,_],Empty),nth1(P,Digits,D)), Steps)
    ).
