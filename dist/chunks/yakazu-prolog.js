import{levels as e}from"../components/yakazu/yakazu-presets.js";function t(e){let t=e.trim().split(`
`).filter(e=>e.trim().length>0);if(t.length<1||t.length>9)throw Error(`Yakazu must have 1 to 9 rows, got ${t.length}`);let n=[],r=0;for(let e=0;e<t.length;e++){let i=t[e];if(!i)throw Error(`Missing row ${e}`);let a=[];for(let t=0;t<i.length;t++){let n=i.charAt(t);if(!/\s/.test(n)){if(n===`#`){a.push({value:``,isEditable:!1,isBlack:!0,isInitial:!1,isError:!1,notes:[]});continue}if(n===`.`){a.push({value:``,isEditable:!0,isBlack:!1,isInitial:!1,isError:!1,notes:[]});continue}if(/[1-9]/.test(n)){let e=n,r=!1;t+1<i.length&&i[t+1]===`!`&&(r=!0,t+=1),a.push({value:r?e:``,isEditable:!r,isBlack:!1,isInitial:r,solution:e,isError:!1,notes:[]});continue}throw Error(n===`!`?`Unexpected '!' at row ${e}, col ${a.length}`:`Invalid character '${n}' at row ${e}, col ${a.length}: expected digit, '.', '#', or '!'`)}}if(a.length>9)throw Error(`Row ${e} has ${a.length} columns, expected at most 9`);r=Math.max(r,a.length),n.push(a)}if(r===0)throw Error(`Yakazu puzzle cannot be empty`);return n.map(e=>e.length===r?e:e.concat(Array.from({length:r-e.length},()=>({value:``,isEditable:!1,isBlack:!0,isInitial:!1,isError:!1,notes:[]}))))}var n=`% Constraint solver and puzzle generation. See yakazu-steps.pl for logical deductions.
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

rated_layout(Level,Rows) :- layout(Level,Rows), Level \\== standard.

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
    generate(standard,Base,S), findall(Alt,(solve(Base,Alt),Alt \\== S),Others),
    findall(I,(nth0(I,Base,0),nth0(I,S,D),forall(member(A,Others),\\+ nth0(I,A,D))),Choices),
    random_member(Pos,Choices),nth0(Pos,S,Digit),
    nth0(Pos,Base,0,Rest),nth0(Pos,P,Digit,Rest).


% Generate a symmetry of a rated board. Transform clues and walls together.
yakazu_variant(Rows,Layout) :-
    maplist(string_chars,Rows,Chars), random_between(0,7,K),
    ( K /\\ 1 =:= 1 -> maplist(reverse,Chars,A) ; A=Chars ),
    ( K /\\ 2 =:= 2 -> reverse(A,B) ; B=A ),
    ( K /\\ 4 =:= 4 -> transpose(B,C) ; C=B ),
    maplist(string_chars,Layout,C).
`,r=`% Teaching rules, walkthrough and difficulty rating. Consult alongside yakazu.pl
% for the board layout, clue parsing and constraint solver.

% White cells are numbered from zero in reading order. Walls break a run;
% a one-cell stretch imposes no permutation constraint.
logical_runs([], []) :- !.
logical_runs([wall|Cells], Runs) :- !, logical_runs(Cells, Runs).
logical_runs(Cells, Runs) :-
    take_white(Cells, Run, Rest), logical_runs(Rest, Tail),
    ( Run = [_,_|_] -> Runs = [Run|Tail] ; Runs = Tail ).
take_white([], [], []).
take_white([wall|More], [], [wall|More]) :- !.
take_white([I|More], [I|Run], Rest) :- take_white(More, Run, Rest).

logical_geometry(Layout, P, H, V) :-
    findall(I,nth0(I,P,_),Ids),
    phrase(sequence_rows(Layout,Rows),Ids), transpose(Rows,Columns),
    maplist(logical_runs,Rows,Hs), append(Hs,H),
    maplist(logical_runs,Columns,Vs), append(Vs,V).

% Fixed and placed cells have an empty candidate list in the working state.
initial_domain(P,Runs,I,Domain) :-
    nth0(I,P,Value),
    ( Value > 0 -> Domain = []
    ; findall(R,(member(R,Runs),memberchk(I,R)),Crossing),
      findall(N,(member(R,Crossing),length(R,N)),Lengths), min_list([9|Lengths],Max),
      findall(D,(between(1,Max,D),\\+ (member(R,Crossing),member(J,R),nth0(J,P,D))),Domain)
    ).

possible(State,D,I) :- nth0(I,State,Ds), memberchk(D,Ds).
positions(State,Run,D,Cells) :- include(possible(State,D),Run,Cells).
choose_cells(0,_,[]) :- !.
choose_cells(N,[I|Is],[I|Js]) :- M is N-1, choose_cells(M,Is,Js).
choose_cells(N,[_|Is],Js) :- choose_cells(N,Is,Js).
% Teaching API, shared with Sudoku. Local contexts list [Position,Candidates]
% for the empty cells of one run. Positions are zero-based white-cell indices.
% An effect is [Position,Digit]. A unit deduction can have several effects.
unit_step(naked_single, Cells, [P], [[P,D]]) :-
    member([P,[D]], Cells).
unit_step(hidden_single, Cells, [P], [[P,D]]) :-
    between(1,9,D), candidate_positions(Cells,D,[P]), member([P,[_,_|_]],Cells).
unit_step(naked_pair, Cells, Witnesses, Effects) :-
    naked_subset(2,Cells,Witnesses,Effects).
unit_step(naked_triple, Cells, Witnesses, Effects) :-
    naked_subset(3,Cells,Witnesses,Effects).
unit_step(hidden_pair, Cells, [A,B], Effects) :-
    between(1,8,X), Min is X+1, between(Min,9,Y),
    candidate_positions(Cells,X,[A,B]), candidate_positions(Cells,Y,[A,B]),
    findall([I,D],(member(I,[A,B]),member([I,Ds],Cells),member(D,Ds),D \\= X,D \\= Y),Effects),
    Effects=[_|_].
unit_step(isolated_count, isolated(H,V,P,S,Action), Witnesses, [[I,D]]) :-
    isolated_effect(H,V,P,S,Witnesses,Action,I,D).
unit_step(x_wing, crossing(H,V,S), Corners, [[I,D]]) :-
    wing_effect(H,V,S,Corners,I,D).

candidate_positions(Cells,D,Positions) :-
    findall(I,(member([I,Ds],Cells),memberchk(D,Ds)),Positions).
subset_candidate(N,[_,Ds]) :- length(Ds,L), between(2,N,L).
naked_subset(N,Cells,Witnesses,Effects) :-
    include(subset_candidate(N),Cells,Pool), choose_cells(N,Pool,Group),
    findall(I,member([I,_],Group),Witnesses),
    findall(D,(member([_,Ds],Group),member(D,Ds)),All), sort(All,Digits), length(Digits,N),
    findall([I,D],(member([I,Ds],Cells),\\+memberchk(I,Witnesses),member(D,Digits),memberchk(D,Ds)),Effects),
    Effects=[_|_].

% A board state carries both run orientations for cross-run deductions.
initial_units(P,Units) :-
    layout(standard,L), initial_units(L,P,Units).
initial_units(L,P,units(H,V,Runs,P,S)) :- initial_candidates(L,P,H,V,Runs,S).
step_context(units(_,_,Runs,_,S),Index,Cells) :-
    integer(Index), nth1(Index,Runs,Run), run_cells(Run,S,Cells).
step_context(units(H,V,_,P,S),isolated(Action),isolated(H,V,P,S,Action)).
step_context(units(H,V,_,_,S),crossing,crossing(H,V,S)).
run_cells(Run,S,Cells) :-
    findall([I,Ds],(member(I,Run),nth0(I,S,Ds),Ds=[_|_]),Cells).

next_step(T,Units,Source,Witnesses,Effects) :-
    next_step(T,Units,Source,_,Witnesses,Effects).
next_step(T,Units,Index,Index,Witnesses,Effects) :-
    member(T,[naked_single,hidden_single,naked_pair,naked_triple,hidden_pair]),
    Units=units(_,_,Runs,_,State), nth1(Index,Runs,Run),
    run_cells(Run,State,Cells), unit_step(T,Cells,Witnesses,Effects).
next_step(isolated_count,Units,isolated(Action),isolated(Action),Witnesses,Effects) :-
    step_context(Units,isolated(Action),Context), unit_step(isolated_count,Context,Witnesses,Effects).
next_step(x_wing,Units,crossing,crossing,Witnesses,Effects) :-
    step_context(Units,crossing,Context), unit_step(x_wing,Context,Witnesses,Effects).

% Keep the compact, one-effect moves consumed by existing playback clients.
legacy_technique(single,naked_single).
legacy_technique(T,T) :- member(T,[hidden_single,naked_pair,naked_triple,hidden_pair,isolated_count,x_wing]).
step_action(naked_single,_,place).
step_action(hidden_single,_,place).
step_action(isolated_count,isolated(Action),Action).
step_action(T,_,remove) :- member(T,[naked_pair,naked_triple,hidden_pair,x_wing]).
logical_move(H-V,Runs,P,S,[Name,Support,Action,I,D]) :-
    legacy_technique(Name,T), Units=units(H,V,Runs,P,S),
    next_step(T,Units,Index,Witnesses,Effects), member([I,D],Effects),
    step_action(T,Index,Action),
    (T==hidden_single -> nth1(Index,Runs,Support) ; Support=Witnesses).

isolated_effect(H,V,P,S,Isolated,Action,I,D) :-
    between(1,9,D),
    isolated_bounds(H,V,P,S,D,NH,FH,OH),
    isolated_bounds(V,H,P,S,D,NV,FV,OV),
    % Horizontal-only occurrences minus vertical-only occurrences = NH - NV.
    Balance is NH-NV-FH+FV, length(OH,A), length(OV,B),
    ( Balance =:= A -> (member(I,OH),Action=place ; member(I,OV),Action=remove)
    ; Balance =:= -B, (member(I,OV),Action=place ; member(I,OH),Action=remove) ),
    append(OH,OV,Isolated).
wing_effect(H,V,S,[A,B,C,E],I,D) :-
    (Base=H,Cross=V ; Base=V,Cross=H), between(1,9,D),
    select(R,Base,Others), positions(S,R,D,[A,B]),
    member(X,Cross), memberchk(A,X), member(Y,Cross), memberchk(B,Y), X \\== Y,
    member(T,Others), positions(S,T,D,[U,W]), (C=U,E=W ; C=W,E=U),
    memberchk(C,X), memberchk(E,Y), member(Line,[X,Y]), member(I,Line),
    \\+ memberchk(I,[A,B,C,E]), possible(S,D,I).

isolated_bounds(Base,Cross,P,S,D,Count,Fixed,Open) :-
    findall(R,(member(R,Base),length(R,L),L>=D),Eligible), length(Eligible,Count),
    findall(I,(member(R,Eligible),member(I,R),\\+ (member(T,Cross),memberchk(I,T))),Ids),
    include(has_digit(P,D),Ids,Givens),length(Givens,Fixed),include(possible(S,D),Ids,Open).
has_digit(P,D,I) :- nth0(I,P,D).

apply_move([_,_,remove,I,D],_,P,S,P,Next) :-
    nth0(I,S,Ds,Rest), selectchk(D,Ds,Remaining), nth0(I,Next,Remaining,Rest).
apply_move([_,_,place,I,D],Runs,P,S,Q,Next) :-
    nth0(I,P,0,Rest), nth0(I,Q,D,Rest),
    findall(J,(member(R,Runs),memberchk(I,R),member(J,R)),Peers),
    update_peers(S,0,I,D,Peers,Next).
update_peers([],_,_,_,_,[]).
update_peers([Ds|Tail],J,I,D,Peers,[New|Updated]) :-
    ( J=:=I -> New=[] ; memberchk(J,Peers) -> delete(Ds,D,New) ; New=Ds ),
    K is J+1, update_peers(Tail,K,I,D,Peers,Updated).

% Pass a valid puzzle. Trace never consults a completion or makes a guess.
yakazu_steps(Layout,P,Steps,Status) :-
    yakazu_frames(Layout,P,_,Frames,Status), maplist(frame_move,Frames,Steps).
frame_move([Move,_],Move).
yakazu_frames(Layout,P,State,Steps,Status) :-
    initial_candidates(Layout,P,H,V,Runs,State), trace_moves(H-V,Runs,P,State,Steps,Status).

initial_candidates(Layout,P,H,V,Runs,State) :-
    logical_geometry(Layout,P,H,V), append(H,V,Runs),
    findall(I,nth0(I,P,_),Ids), maplist(initial_domain(P,Runs),Ids,State).

% This unique position admits each of the seven techniques from its starting clues.
% Every alternative is an independent deduction from the same candidate state.
practice_position(Technique,P,Initial,Alternatives) :-
    practice_start(techniques,P,Initial), layout(standard,Rows),
    logical_geometry(Rows,P,H,V), append(H,V,Runs),
    findall(Move, (Move=[Technique,_,_,_,_], logical_move(H-V,Runs,P,Initial,Move)), Found),
    sort(Found,Moves), Moves=[_|_],
    maplist(practice_frame(Runs,P,Initial),Moves,Alternatives).
practice_frame(Runs,P,Initial,Move,[Move,After]) :- apply_move(Move,Runs,P,Initial,_,After).

practice_clues(techniques,P) :-
    Rows=["..4..#.#4",".#.......","#.3.#..#.","2#..32.4.",".......5#",
          ".4.15#1.#","#1#4.....","2..#2#...",".#2.#..31"],
    layout_clues(Rows,P).
practice_clues(component,P) :- example(P).
practice_start(Kind,P,State) :-
    practice_clues(Kind,P), layout(standard,L), initial_candidates(L,P,_,_,_,State).

% Prepare a repeatable unit_step/4 query for the lesson and apply its effects.
practice_deduction(T,P,S,Context,Witnesses,Effects,Action,Next) :-
    layout(standard,L), logical_geometry(L,P,H,V), append(H,V,Runs), Units=units(H,V,Runs,P,S),
    next_step(T,Units,Index,Witnesses,Effects), step_context(Units,Index,Context),
    step_action(T,Index,Action), apply_effects(Effects,Action,Runs,P,S,_,Next).

% Exercise moves use the current candidates, including earlier eliminations.
practice_step(Technique,P,State,Move,Next) :-
    layout(standard,L), logical_geometry(L,P,H,V), append(H,V,Runs),
    Move=[Technique,_,_,_,_], logical_move(H-V,Runs,P,State,Move),
    apply_move(Move,Runs,P,State,_,Next).

trace_moves(Axes,Runs,P,S,Steps,Status) :-
    ( \\+ memberchk(0,P) -> Steps=[], Status=solved
    ; once(logical_move(Axes,Runs,P,S,Move)) ->
      Steps=[[Move,Next]|More], apply_move(Move,Runs,P,S,Q,Next), trace_moves(Axes,Runs,Q,Next,More,Status)
    ; Steps=[], Status=stalled ).


% As in Sudoku, walkthrough/2 succeeds only for a complete logical solution.
% Each move records [Technique,Source,Target,Witnesses,Effects].
walkthrough(Clues,Moves) :-
    initial_units(Clues,Units), walkthrough_state(Units,Moves,0).
walkthrough_state(units(H,V,Runs,P,S),Moves,Remaining) :-
    Units=units(H,V,Runs,P,S),
    ( once(next_step(T,Units,Source,Target,Witnesses,Effects)) ->
        Moves=[[T,Source,Target,Witnesses,Effects]|More], step_action(T,Source,Action),
        apply_effects(Effects,Action,Runs,P,S,Q,Next),
        walkthrough_state(units(H,V,Runs,Q,Next),More,Remaining)
    ; Moves=[], include(=(0),P,Empty),length(Empty,Remaining) ).
apply_effects([],_,_,P,S,P,S).
apply_effects([[I,D]|More],Action,Runs,P,S,Q,Next) :-
    apply_move([_,_,Action,I,D],Runs,P,S,P1,S1), apply_effects(More,Action,Runs,P1,S1,Q,Next).


% Rating and uniqueness use the Sudoku API and its four level names.
technique_level(naked_single,basic).
technique_level(hidden_single,intermediate).
technique_level(naked_pair,advanced).
technique_level(naked_triple,advanced).
technique_level(hidden_pair,advanced).
technique_level(isolated_count,expert).
technique_level(x_wing,expert).
rated_step([T,_,_,_,_],[Level,T]) :- technique_level(T,Level).
rate_puzzle(P,Steps,Remaining) :-
    layout(standard,L), rate_puzzle(L,P,Steps,Remaining).
rate_puzzle(L,P,Steps,Remaining) :-
    initial_units(L,P,Units), walkthrough_state(Units,Moves,Remaining), maplist(rated_step,Moves,Steps).
evaluate_puzzle(P,Count,First,Level,Steps,Remaining) :-
    layout(standard,L), evaluate_puzzle(L,P,Count,First,Level,Steps,Remaining).
evaluate_puzzle(L,P,Count,First,Level,Steps,Remaining) :-
    once(findnsols(2,S,candidate(L,P,2,S),Solutions)),length(Solutions,Count),
    (Solutions=[First|_] -> true ; First=[]),
    ( Count=:=1 ->
        rate_puzzle(L,P,Steps,Remaining),
        ( Remaining>0 -> Level=unrated
        ; memberchk([expert,_],Steps) -> Level=expert
        ; memberchk([advanced,_],Steps) -> Level=advanced
        ; memberchk([intermediate,_],Steps) -> Level=intermediate
        ; Level=basic )
    ; Level=unrated, Steps=[], Remaining=0 ).
estimate_puzzle(P,Level) :- evaluate_puzzle(P,_,_,Level,_,_).


% Keep the deduction-only teaching trace intact. For complete solution playback,
% continue a stalled trace with values from the constraint solver.
yakazu_replay(L,P,Solution,Initial,Frames,solved) :-
    initial_candidates(L,P,H,V,Runs,Initial),
    trace_moves(H-V,Runs,P,Initial,Deductions,Status),
    ( Status==solved -> Frames=Deductions
    ; (last(Deductions,[_,State]) -> true ; State=Initial),
      findall(I,(nth0(I,P,0),\\+member([[_,_,place,I,_],_],Deductions)),Empty),
      search_frames(Empty,Runs,P,State,Solution,More), append(Deductions,More,Frames) ).
search_frames([],_,_,_,_,[]).
search_frames([I|Is],Runs,P,State,Solution,[[Move,Next]|Frames]) :-
    nth0(I,Solution,D), Move=[search,[],place,I,D],
    apply_move(Move,Runs,P,State,Q,Next), search_frames(Is,Runs,Q,Next,Solution,Frames).

% Try a bounded number of clue patterns when an exact target is requested.
create_yakazu(Request,Target,L,P,S,Level) :-
    between(1,8,Attempt), (Request==any -> random_member(Seed,[basic,intermediate,advanced,expert]) ; Seed=Request),
    rated_layout(Seed,Rows),
    % The rated original is a guaranteed fallback for an untargeted request.
    ( Attempt=:=8, Target==default -> L=Rows ; yakazu_variant(Rows,L) ),
    layout_clues(L,Base),
    once(candidate(L,Base,2,S)), yakazu_clue_target(Target,Base,S,P),
    evaluate_puzzle(L,P,1,_,Level,_,0), Level \\== unrated,
    (Request==any ; Request==Level), !.

yakazu_clue_target(default,P,_,P) :- !.
yakazu_clue_target(Target,Base,S,P) :-
    include(positive_clue,Base,Fixed), length(Fixed,N), Delta is Target-N,
    ( Delta>=0 -> findall(I,nth0(I,Base,0),Choices)
    ; findall(I,(nth0(I,Base,D),D>0),Choices) ),
    random_permutation(Choices,Order), K is abs(Delta), length(Changed,K), append(Changed,_,Order),
    findall(D,(nth0(I,Base,B),
        (memberchk(I,Changed) -> (Delta>=0 -> nth0(I,S,D) ; D=0) ; D=B)),P).
positive_clue(D) :- D>0.
`;async function i(){let{createPrologEngine:e}=await import(`../components/prolog/prolog-engine.js`),{prolog:t}=await e(()=>{});return await t.load_string(n,`/yakazu.pl`),await t.load_string(r,`/yakazu-steps.pl`),t}var a,o=Promise.resolve();function s(e){let n=t(e),r=n.map(e=>e.map(e=>e.isBlack?`#`:`.`).join(``)),i=n.flat().filter(e=>!e.isBlack);return{layout:r,clues:i.map(e=>Number(e.value)),labels:n.flatMap((e,t)=>e.flatMap((e,n)=>e.isBlack?[]:[`R${t+1}C${n+1}`])),authored:i.map(e=>Number(e.solution??0))}}function c(e,t){let n=o.then(async()=>{a??=i().catch(e=>{throw a=void 0,e});let[n]=await(await a).forEach(`once((${e}))`);if(!n)throw Error(t);return n});return o=n.then(()=>{},()=>{}),n}function l(e,t){let n=0;return e.map(e=>Array.from(e,e=>e===`#`?null:t[n++]))}function u(e,t,n){let r=0;return e.map(e=>Array.from(e,e=>{if(e===`#`)return`#`;let i=n[r];return t[r++]?`${i}!`:String(i)}).join(``)).join(`
`)}async function d(t,n){if(t!==`any`&&!e.includes(t))throw RangeError(`Unknown Yakazu difficulty.`);if(n!==void 0&&(!Number.isInteger(n)||n<1||n>65))throw RangeError(`The clue target must be an integer from 1 to 65.`);let r=await c(`create_yakazu(${t},${n??`default`},Layout,Clues,Digits,Level)`,`Could not generate a unique Yakazu with the requested difficulty and clue count.`);return{level:r.Level,puzzle:u(r.Layout.map(String),r.Clues,r.Digits)}}async function f(t){let{layout:n,clues:r}=s(t),i=await c(`evaluate_puzzle(${JSON.stringify(n)},${JSON.stringify(r)},Count,First,Level,Steps,Remaining)`,`Could not evaluate this Yakazu.`);return{solutionCount:i.Count,solution:i.Count===1?l(n,i.First):null,level:e.find(e=>e===i.Level)??null,steps:i.Steps,remaining:i.Count===1?Number(i.Remaining):null}}async function p(e){let{layout:t,clues:n,authored:r}=s(e),i=(await c(`solve(${JSON.stringify(t)},${JSON.stringify(n)},${JSON.stringify(r)},Digits)`,`No solution satisfies this Yakazu.`)).Digits;return{solution:l(t,i),puzzle:u(t,n,i),digits:i}}async function m(e,t){let{layout:n,clues:r,labels:i}=s(e),a=`${JSON.stringify(n)},${JSON.stringify(r)}`;return{trace:await c(t?`yakazu_replay(${a},${JSON.stringify(t)},Initial,Frames,Status)`:`yakazu_frames(${a},Initial,Frames,Status)`,`Could not prepare Yakazu playback.`),clues:r,labels:i}}export{t as a,m as i,d as n,p as r,f as t};
//# sourceMappingURL=yakazu-prolog.js.map