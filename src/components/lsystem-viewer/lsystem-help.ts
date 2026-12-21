/** @module components/lsystem-viewer/lsystem-help */

/** Each definition is a complete, independent L-system. */
export const lsystemHelp = `
<article>
  <h3>Start with a Koch curve</h3>
  <pre><code>axiom: F
iterations: 3
angle: 60
rule: F => F+F--F+F</code></pre>
  <p>An L-system starts with a string called the <strong>axiom</strong>. Each iteration replaces all matching symbols at once. The turtle then reads the resulting string as drawing instructions.</p>
  <p>Here, one segment becomes four. The next iterations produce 16 and 64 segments. Change the axiom to <code>F--F--F</code> to start from a triangle and draw a snowflake.</p>
  <p>Press <kbd>Shift</kbd>+<kbd>Enter</kbd> in the editor to run the definition with this drawer open. The drawing starts at the last iteration. In the drawing panel, choose <strong>Reset</strong> to see the axiom, then <strong>Step</strong> or <strong>Play</strong> to watch it grow. The viewer toolbar’s <strong>Reset</strong> restores the original source.</p>
  <h3>Write a definition</h3>
  <p>Write one directive per line. A <code>#</code> starts a comment.</p>
  <dl>
    <dt><code>axiom: F</code></dt><dd>The required starting string, shown at iteration 0.</dd>
    <dt><code>rule: F => FF</code></dt><dd>Replace each F with two F symbols. Add a line for each rule. Symbols without a matching rule stay unchanged.</dd>
    <dt><code>iterations: 4</code></dt><dd>Number of rewrites, from 0 to 12. The default is 4.</dd>
    <dt><code>angle: 90</code></dt><dd>Turn in degrees. The default is 90.</dd>
    <dt><code>step: 10</code></dt><dd>Positive distance per move. The default is 10. The drawing automatically fits the preview.</dd>
    <dt><code>orientation: north</code></dt><dd>Initial direction. Choose <code>east</code> (default), <code>north</code>, <code>west</code> or <code>south</code>.</dd>
  </dl>
  <h3>Read the drawing symbols</h3>
  <dl>
    <dt><code>F</code> and <code>G</code></dt><dd>Move forward and draw a line. Change the drawing alphabet with <code>draw: A,B</code>.</dd>
    <dt><code>M</code></dt><dd>Move forward without drawing. Use <code>move: m</code> to assign a different symbol.</dd>
    <dt><code>+</code> and <code>-</code></dt><dd>Turn clockwise and counterclockwise, respectively. Two signs turn twice. Use <code>+(45)</code> for a single 45° clockwise turn.</dd>
    <dt><code>[</code> and <code>]</code></dt><dd>Save the position and direction, then restore them without drawing a return line. Pairs can nest.</dd>
    <dt><code>X</code> and <code>Y</code></dt><dd>Use these as helpers in rules. They have no drawing action unless you assign one.</dd>
  </dl>
  <h3>Try another pattern</h3>
  <details>
    <summary><strong>Branching plant</strong></summary>
    <p>Each bracketed branch starts on the stem. Increase the angle to spread the branches apart.</p>
    <pre><code>axiom: F
orientation: north
iterations: 3
angle: 25
rule: F => F[+F]F[-F]F</code></pre>
  </details>
  <details>
    <summary><strong>Dragon curve</strong> — two rules</summary>
    <p>X and Y control the turns. Only F draws a segment in this example.</p>
    <pre><code>axiom: FX
iterations: 8
angle: 90
rule: X => X+YF+
rule: Y => -FX-Y</code></pre>
  </details>
  <details>
    <summary><strong>Cantor set</strong> — gaps and custom symbols</summary>
    <p>A draws a segment and B leaves a gap. Each iteration removes the middle third of every remaining segment.</p>
    <pre><code>axiom: A
iterations: 3
draw: A
move: B
rule: A => ABA
rule: B => BBB</code></pre>
  </details>
  <details>
    <summary><strong>Shorter branches</strong> — parameters and conditions</summary>
    <p>In <code>F(x)</code>, x is the drawing distance. The rule applies only while x exceeds 8. Each new branch is 70% as long as its parent.</p>
    <pre><code>axiom: F(30)
orientation: north
iterations: 5
angle: 30
rule: F(x) : x &gt; 8 => F(x)[+F(x*0.7)][-F(x*0.7)]</code></pre>
  </details>
  <details>
    <summary><strong>Random turns</strong> — weights and seed</summary>
    <p>Separate alternatives with <code>|</code>. The first choice has twice the weight of the second. Change <code>seed</code> to try another pattern or reuse it to reproduce the same choices. The default seed is 0.</p>
    <pre><code>axiom: F(10)
iterations: 5
angle: 30
seed: 42
rule: F(x) => 2:F(x)+F(x) | 1:F(x)-F(x)</code></pre>
  </details>
  <h3>If the drawing fails</h3>
  <p>Check the axiom, rule arrows and matching brackets. Start with one or two iterations. The viewer accepts 20,000 source characters, 256 characters per replacement and 200,000 characters in the expanded string.</p>
</article>`;
