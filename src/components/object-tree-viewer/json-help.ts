/** @module components/object-tree-viewer/json-help */

/** JSON syntax and its mapping to the tree preview. */
export const jsonHelp = String.raw`
<article>
  <h3>From JSON to a tree</h3>
  <pre><code>{
  "name": "Ada",
  "skills": ["Math", "Music"],
  "scores": { "quiz": 9.5, "exam": null },
  "active": true
}</code></pre>
  <p>Expand <code>skills</code> to find <code>"Math"</code> at index <code>0</code> and <code>"Music"</code> at index <code>1</code>. Replace <code>null</code> with <code>8</code> in the editor and watch the <code>exam</code> leaf change.</p>
  <h3>Six kinds of value</h3>
  <p>A JSON document contains one value. It can be a whole tree or a single leaf.</p>
  <dl>
    <dt><strong>Object</strong> <code>{"name": "Ada"}</code></dt>
    <dd>Keys label the branches. Use double quotes around each key and a colon before its value. Keep keys unique.</dd>
    <dt><strong>Array</strong> <code>[1, "two", false]</code></dt>
    <dd>Items keep their order. Indices start at zero. Arrays and objects can nest inside each other.</dd>
    <dt><strong>String</strong> <code>"007"</code></dt>
    <dd>Use double quotes. Inside a string, write <code>\"</code> for a quote, <code>\\</code> for a backslash, <code>\n</code> for a new line and <code>\t</code> for a tab.</dd>
    <dt><strong>Number</strong> <code>-12</code>, <code>3.14</code>, <code>6.02e23</code></dt>
    <dd>Use a decimal point. Write <code>0.5</code> instead of <code>.5</code>. A number like <code>7</code> needs no quotes or leading zeros.</dd>
    <dt><strong>Boolean</strong> <code>true</code> or <code>false</code></dt>
    <dd>Use lowercase. Compare <code>false</code> with the string <code>"false"</code>.</dd>
    <dt><strong>Null</strong> <code>null</code></dt>
    <dd>Marks an explicit absence of data. The key remains visible in the tree.</dd>
  </dl>
  <h3>When parsing fails</h3>
  <ul>
    <li>Separate entries with commas. Remove the last comma before <code>}</code> or <code>]</code>.</li>
    <li>Match braces, brackets and double quotes. Escape line breaks inside strings.</li>
    <li>Remove comments and JavaScript expressions. JSON has no <code>undefined</code>, <code>NaN</code> or <code>Infinity</code>.</li>
  </ul>
  <p>The tree returns automatically as soon as the source is valid.</p>
</article>`;
