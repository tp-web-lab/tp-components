/** @module components/xy-plot-viewer/xy-plot-help */

/** Each code block adds to the same plot. */
export const xyPlotHelp = `
<article>
  <h3>Three curves on one plot</h3>
  <p>Write one declaration per line. Each curve chooses its own coordinates. No graph header is needed.</p>
  <pre><code>x-axis = [-5, 5]
y-axis = [-5, 5]
curve Sine = function(x, sin(x))
curve Rose = polar(t, 2*cos(3*t))
curve Oval = parametric(t, 3*cos(t), 2*sin(t))</code></pre>
  <dl>
    <dt><strong>Cartesian</strong></dt><dd><code>function(x, y)</code> gives the height at each <code>x</code>.</dd>
    <dt><strong>Polar</strong></dt><dd><code>polar(t, r)</code> gives the radius at angle <code>t</code> in radians.</dd>
    <dt><strong>Parametric</strong></dt><dd><code>parametric(t, x, y)</code> gives both coordinates at parameter <code>t</code>.</dd>
  </dl>
  <h3>Intervals and line styles</h3>
  <pre><code>curve f = function(x, x*x, range=[0, 2]) style=dashed</code></pre>
  <p>Put <code>range</code> inside the call and <code>style</code> after it. Choose <code>solid</code>, <code>dashed</code>, <code>dotted</code> or <code>dash-dot</code>.</p>
  <p>Cartesian curves follow the horizontal axis. Polar and parametric curves default to one turn. Change their intervals independently with increasing bounds.</p>
  <pre><code>theta-axis = [0, 2*PI]
t-axis = [0, 2*PI]
samples = 512</code></pre>
  <h3>Axes and grid</h3>
  <pre><code>label = "Mixed curves"
legend-x = "x"
legend-y = "y"
x-ticks = [-4, -2, 0, 2, 4]
y-ticks = [-4, -2, 0, 2, 4]
x-axis-at = 0
y-axis-at = 0
grid = both</code></pre>
  <p>Grid options are <code>both</code>, <code>horizontal</code>, <code>vertical</code> and <code>none</code>.</p>
  <h3>Points and vectors</h3>
  <pre><code>point O = (0, 0)
point A = (3, 2)
vector u = vector(O, A)</code></pre>
  <p>Give every object a unique name. The arrow runs from O to A.</p>
  <h3>Step-by-step reveal</h3>
  <pre><code>anim = ["Sine", ["Rose", "Oval"], "f", "O", "A", "u"]</code></pre>
  <p>Use names from the plot. A nested list reveals several objects together.</p>
  <h3>Expressions</h3>
  <p>Use <code>PI</code>, <code>E</code>, parentheses and explicit multiplication such as <code>2*x</code>. Write powers as <code>x**2</code> or <code>pow(x, 2)</code>.</p>
  <dl>
    <dt>Trigonometry</dt><dd><code>sin cos tan asin acos atan</code></dd>
    <dt>Hyperbolic functions</dt><dd><code>sinh cosh tanh asinh acosh atanh</code></dd>
    <dt>Powers and natural logarithm</dt><dd><code>sqrt pow exp log</code></dd>
    <dt>Other functions</dt><dd><code>abs min max ceil floor round random</code></dd>
  </dl>
</article>`;
