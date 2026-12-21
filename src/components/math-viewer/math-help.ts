/** @module components/math-viewer/math-help */

/** Equivalent expressions in the two input notations. */
export const mathHelp = String.raw`
<article>
  <h3>Compare the two notations</h3>
  <p>Choose the notation with the ⇄ button, paste an expression without delimiters and press <kbd>Shift</kbd>+<kbd>Enter</kbd>. Switching notation reinterprets the source without translating it.</p>
  <table>
    <thead><tr><th>LaTeXMath</th><th>AsciiMath</th></tr></thead>
    <tbody>
      <tr><td><code>x_{n+1}^2</code></td><td><code>x_(n+1)^2</code></td></tr>
      <tr><td><code>\frac{a+b}{c}</code></td><td><code>(a+b)/c</code></td></tr>
      <tr><td><code>\sqrt{x^2+y^2}</code></td><td><code>sqrt(x^2+y^2)</code></td></tr>
      <tr><td><code>\sqrt[3]{x}</code></td><td><code>root(3)(x)</code></td></tr>
      <tr><td><code>\sin(\pi/2)</code></td><td><code>sin(pi/2)</code></td></tr>
      <tr><td><code>\alpha \le \beta</code></td><td><code>alpha &lt;= beta</code></td></tr>
      <tr><td><code>\sum_{i=1}^{n} i</code></td><td><code>sum_(i=1)^n i</code></td></tr>
      <tr><td><code>\int_0^1 x\,dx</code></td><td><code>int_0^1 x dx</code></td></tr>
    </tbody>
  </table>
</article>`;
