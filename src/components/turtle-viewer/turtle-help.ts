/** @module components/turtle-viewer/turtle-help */

/** Each program can run independently in the Turtle editor. */
export const turtleHelp = `
<article>
  <h3>Draw a square</h3>
  <pre><code>turtle color=teal strokeWidth=3
repeat(4) {
  forward 100
  right 90
}</code></pre>
  <p>Choose <strong>Run</strong> to draw, then <strong>Replay</strong> to watch each step. For a pentagon, change the count to <code>5</code> and the turn to <code>72</code> degrees. A regular polygon turns through 360 divided by its number of sides.</p>
  <h3>Move and turn</h3>
  <p>The turtle starts at <code>(0, 0)</code> facing right. Positive x points right and positive y points down.</p>
  <dl>
    <dt><code>forward 60</code></dt><dd>Draw 60 units along the current heading. Use a negative distance to draw backwards.</dd>
    <dt><code>move 30</code></dt><dd>Travel 30 units without drawing.</dd>
    <dt><code>left 45</code> or <code>right 45</code></dt><dd>Add or subtract 45 degrees from the heading.</dd>
    <dt><code>goto(80, -40)</code></dt><dd>Draw to an absolute position. Use <code>goto(0, 0, false)</code> to return to the origin without drawing.</dd>
  </dl>
  <h3>Save a position</h3>
  <pre><code>turtle heading=-90 color=green
forward 60
push
right 35
forward 50
pop
left 35
forward 50</code></pre>
  <p><code>push</code> saves the position and heading at the fork. <code>pop</code> restores them before the second branch.</p>
  <h3>Grid, pens and layers</h3>
  <pre><code>grid color=silver
turtle name=alice color=navy shape=arrow
forward 96
turtle name=bob x=48 y=-48 heading=90 color=coral
forward 96
use alice
style color=teal strokeWidth=4
forward 48</code></pre>
  <dl>
    <dt><code>grid</code></dt><dd>Display a square grid across the drawing area to help you position the turtles and compare distances. The lines are 24 SVG units apart. Here, <code>color=silver</code> sets the grid line color.</dd>
    <dt><code>turtle</code> and <code>use</code></dt><dd>After <code>bob</code> draws the vertical line, <code>use alice</code> resumes the horizontal line where <code>alice</code> stopped. Names are case-sensitive. Set <code>x</code>, <code>y</code> and <code>heading</code> when creating it.</dd>
    <dt><code>style</code> or <code>set</code></dt><dd>Change the current pen. Use named colors or <code>rgb(20,90,160)</code>. A <code>#</code> starts a comment, including in a hex color.</dd>
    <dt><code>shape</code> and <code>shapeSize</code></dt><dd>Choose <code>triangle</code>, <code>square</code>, <code>circle</code>, <code>arrow</code>, <code>turtle</code>, <code>rabbit</code> or <code>none</code>.</dd>
    <dt><code>speed=6</code></dt><dd>Replay speed ranges from 1 (slowest) to 10 (fastest).</dd>
    <dt><code>z-index=0</code></dt><dd>Higher layers appear in front. The grid sits at −1.</dd>
  </dl>
  <h3>Loops and reusable shapes</h3>
  <pre><code>define polygon(n, size) {
  repeat(n) {
    forward size
    right 360/n
  }
}
call polygon(6, 50)</code></pre>
  <p>Write one instruction per line. Put the opening brace on the header line and the closing brace on its own line. For one command, try <code>repeat(3, forward 10)</code>. Counts must be non-negative integers.</p>
  <p>Use <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> and parentheses in numeric expressions.</p>
  <h3>Conditions and recursion</h3>
  <pre><code>define spiral(n, size) {
  forward size
  right 90
  if(n-1, call spiral(n-1, (size)+5), move 0)
}
call spiral(12, 10)</code></pre>
  <p>In <code>if(test, then, else)</code>, zero selects the last branch. Here the turtle draws 12 segments. When <code>n</code> reaches 1, <code>move 0</code> ends the recursion.</p>
</article>`;
