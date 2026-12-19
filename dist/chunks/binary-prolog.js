async function e(){let{createPrologEngine:e}=await import(`../components/prolog/prolog-engine.js`),{prolog:t}=await e(()=>{});return await t.load_string(`:- use_module(library(clpfd)).
:- use_module(library(random)).

% In a clue grid, -1 is empty; both 0 and 1 are playable digits.
example(Clues) :- example(6, Clues).

example(6, [
    [-1,0,-1,0,-1,-1], [-1,1,-1,-1,-1,-1], [1,0,-1,1,0,0],
    [-1,-1,-1,-1,-1,-1], [1,-1,-1,-1,1,-1], [-1,0,0,-1,-1,-1]
]).

example(8, [
    [-1,1,0,-1,-1,0,-1,-1],
    [1,-1,-1,-1,0,0,-1,-1],
    [-1,1,-1,-1,-1,-1,-1,-1],
    [1,1,-1,-1,-1,0,-1,0],
    [-1,-1,0,-1,-1,-1,-1,-1],
    [-1,0,-1,-1,-1,0,-1,-1],
    [-1,-1,-1,1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,0]
]).

example(10, [
    [1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,1,-1,-1,-1,-1,-1],
    [-1,-1,-1,1,-1,-1,-1,-1,-1,0],
    [0,-1,1,-1,-1,-1,-1,-1,-1,-1],
    [-1,1,1,-1,-1,-1,-1,0,-1,0],
    [-1,-1,-1,-1,-1,1,-1,-1,-1,-1],
    [-1,0,0,-1,1,-1,1,-1,-1,1],
    [-1,-1,-1,1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [1,1,-1,1,-1,-1,1,1,-1,-1]
]).

example(12, [
    [0,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1],
    [-1,1,-1,-1,-1,1,-1,1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,1,-1,-1,0,0],
    [0,-1,-1,-1,-1,1,-1,-1,-1,0,0,-1],
    [-1,1,1,-1,1,1,-1,-1,0,-1,-1,-1],
    [-1,1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,1,1,-1,-1,-1,-1,-1,-1,-1,-1],
    [0,1,-1,-1,-1,0,-1,-1,0,0,-1,-1],
    [-1,1,-1,-1,0,-1,-1,-1,0,-1,-1,-1],
    [-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1],
    [-1,1,-1,-1,-1,0,0,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,0,0,-1,1,-1,-1,-1,-1]
]).

cell(-1, _) :- !.
cell(D, D) :- between(0, 1, D).

solve(Clues, Rows) :-
    length(Clues, Size), Size >= 2, 0 is Size mod 2, maplist(length_is(Size), Clues),
    maplist(maplist(cell), Clues, Rows), append(Rows, Cells), Cells ins 0..1,
    transpose(Rows, Columns), valid_lines(Rows), valid_lines(Columns),
    labeling([ff], Cells).

length_is(Size, Line) :- length(Line, Size).
valid_lines(Lines) :- maplist(valid_line, Lines, Codes), all_distinct(Codes).
valid_line(Line, Code) :-
    length(Line, Size), Half is Size // 2, sum(Line, #=, Half), no_triples(Line),
    foldl(binary_digit, Line, 0, Code).
binary_digit(Digit, Prefix, Code) :- Code #= 2*Prefix + Digit.
no_triples([A,B,C|Rest]) :-
    A+B+C #>= 1, A+B+C #=< 2, no_triples([B,C|Rest]).
no_triples([_,_]).

evaluate(Clues, Count, First) :-
    once(findnsols(2, S, solve(Clues, S), Answers)), length(Answers, Count),
    ( Answers = [First|_] -> true ; First = [] ).

% Mirroring, transposing and swapping the digits preserve a unique solution.
generate_puzzle(Target, Clues, Solution) :-
    generate_puzzle(6, Target, Clues, Solution).

generate_puzzle(Size, Target, Clues, Solution) :-
    example(Size, Seed), clue_count(Seed, Min), Max is Size*Size,
    integer(Target), between(Min, Max, Target),
    random_between(0,1,H), (H = 1 -> maplist(reverse, Seed, A) ; A = Seed),
    random_between(0,1,V), (V = 1 -> reverse(A, B) ; B = A),
    random_between(0,1,T), (T = 1 -> transpose(B, C) ; C = B),
    random_between(0,1,Flip), maplist(maplist(swap_digit(Flip)), C, Base),
    once(solve(Base, Solution)),
    findall([R,K,D], (nth1(R,Base,Line), nth1(K,Line,-1),
                       nth1(R,Solution,Full), nth1(K,Full,D)), Choices),
    random_permutation(Choices, Order), N is Target-Min, length(Added,N),
    append(Added,_,Order), foldl(place,Added,Base,Clues).

clue_count(Grid, Count) :-
    append(Grid, Cells), exclude(=(-1), Cells, Given), length(Given, Count).

swap_digit(_, -1, -1) :- !.
swap_digit(Flip, D, V) :- V is (D+Flip) mod 2.
place([R,C,D], Grid, Next) :-
    nth1(R,Grid,Row,Others), nth1(C,Row,-1,Rest),
    nth1(C,NewRow,D,Rest), nth1(R,Next,NewRow,Others).

% Deduce one digit in a row or column, keeping the rule and its location.
step(Grid, Rule, R, C, D, Axis) :-
    ( Axis = row, nth1(R,Grid,Line), nth1(C,Line,-1), P = C
    ; Axis = column, transpose(Grid,Columns), nth1(C,Columns,Line), nth1(R,Line,-1), P = R ),
    deduction(Rule, Line, P, D).

deduction(balance, Line, _, D) :-
    between(0,1,Other), include(=(Other),Line,Matches), length(Line,Size), Half is Size // 2, length(Matches,Half), D is 1-Other.
deduction(Rule, Line, P, D) :-
    length(Line,Size), Last is Size-2, between(1,Last,Start), Next is Start+1, End is Start+2,
    ( P = Start, A = Next, B = End, Rule = pair
    ; P = End, A = Start, B = Next, Rule = pair
    ; P = Next, A = Start, B = End, Rule = gap ),
    nth1(A,Line,Other), Other >= 0, nth1(B,Line,Other), D is 1-Other.

walkthrough(Grid, Moves) :-
    ( once(step(Grid, Rule, R, C, D, Axis)) ->
        Moves = [[Rule,R,C,D,Axis]|Rest], place([R,C,D],Grid,Next), walkthrough(Next,Rest)
    ; append(Grid,Cells), \\+ memberchk(-1,Cells), Moves = [] ).

% Keep the logical order. If the three elementary rules stall, use the
% solver's completion for one placement, then try the logical rules again.
replay(Grid, Solution, Moves) :-
    ( once(replay_step(Grid,Solution,Rule,R,C,D,Axis)) ->
        Moves=[[Rule,R,C,D,Axis]|Rest], place([R,C,D],Grid,Next),
        replay(Next,Solution,Rest)
    ; Moves=[] ).

replay_step(Grid,_,Rule,R,C,D,Axis) :- step(Grid,Rule,R,C,D,Axis).
replay_step(Grid,Solution,search,R,C,D,grid) :-
    nth1(R,Grid,Row), nth1(C,Row,-1), nth1(R,Solution,Full), nth1(C,Full,D).
`,`/binary.pl`),t}var t,n=Promise.resolve();function r(r){let i=n.then(async()=>{t??=e().catch(e=>{throw t=void 0,e});let[n]=await(await t).forEach(`once((${r}))`);if(!n)throw Error(`No Binary solution fits these clues.`);return n});return n=i.then(()=>{},()=>{}),i}export{r as t};
//# sourceMappingURL=binary-prolog.js.map