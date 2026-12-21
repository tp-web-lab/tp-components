/** @module components/word-cloud-viewer/word-cloud-help */
import { COLORS, DEFAULT_PALETTE, SHAPES } from "../word-cloud/palettes.js";

/** Keep the reference and the Settings menu on the same set of choices. */
export const wordCloudHelp = `
<article>
  <h3>Rank the words</h3>
  <pre><code>Music
Melody, Rhythm
Tempo, Harmony, Rest
Grand piano, Violin, Flute</code></pre>
  <p>Start with the largest words. Each line is a smaller rank. A comma gives words the same size, while spaces keep a phrase like <strong>Grand piano</strong> together. Leave a line empty to skip a rank.</p>
  <h3>Style the cloud</h3>
  <p>Add any of these settings at the top. Leave a blank line before the words.</p>
  <pre><code>shape = heart
color = rose
bg-color = ivory
scale = 1.2
rotate = 30

Music
Melody, Rhythm
Tempo, Harmony, Rest
Grand piano, Violin, Flute</code></pre>
  <p>Choose <strong>Run</strong> after editing the source. Changes in <strong>Settings</strong> update the source and preview immediately.</p>
  <h3>Shape</h3>
  <p><code>shape</code> defaults to <code>circle</code>. Choose from ${SHAPES.map((name) => `<code>${name}</code>`).join(", ")}.</p>
  <h3>Text and background</h3>
  <p><code>color</code> varies the shades of the words. <code>bg-color</code> fills the shape. Both use the violet TP palette (<code>${DEFAULT_PALETTE}</code>) unless you choose another palette. Use <code>bg-color = transparent</code> to remove the fill.</p>
  <ul class="tp-word-cloud-viewer-palettes">${COLORS.map((name) => `<li><span class="tp-${name}" aria-hidden="true"></span><code>${name}</code></li>`).join("")}</ul>
  <h3>Size and rotation</h3>
  <dl>
    <dt><code>scale = 1</code></dt>
    <dd>Multiply all font sizes by a factor from 0.1 to 4. Crowded clouds shrink as a group to fit.</dd>
    <dt><code>rotate = 0</code></dt>
    <dd>Keep words horizontal at 0. Choose an angle from −90 to 90 degrees to mix horizontal and tilted words.</dd>
  </dl>
</article>`;
