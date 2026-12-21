/** @module components/abc-music-viewer/abc-music-help */

/** Each example is a complete tune with its own reference number. */
export const abcMusicHelp = `
<article>
  <h3>Play a scale</h3>
  <pre><code>X:1
T:Up the scale
M:4/4
L:1/4
Q:1/4=96
K:C
C D E F | G A B c |]
w: Do re mi fa | sol la ti do |</code></pre>
  <p>Copy a tune into the editor and press <kbd>Shift</kbd>+<kbd>Enter</kbd> to update the score. If playback is enabled, select <strong>Play</strong>. Change <code>96</code> to <code>120</code> and listen again.</p>
  <h3>Read the header</h3>
  <dl>
    <dt><code>X:1</code> and <code>T:Up the scale</code></dt><dd>Reference number and title. For a tune book, separate tunes with a blank line and give each a different number.</dd>
    <dt><code>M:4/4</code></dt><dd>Meter. Each bar holds four quarter notes. Try <code>M:3/4</code> for a waltz.</dd>
    <dt><code>L:1/4</code></dt><dd>Unit note length. A plain letter lasts one quarter note here.</dd>
    <dt><code>Q:1/4=96</code></dt><dd>Tempo in quarter notes per minute.</dd>
    <dt><code>K:C</code></dt><dd>Key signature. End the header with the key, for example <code>K:G</code> for G major or <code>K:Am</code> for A minor.</dd>
  </dl>
  <h3>Pitch and rhythm</h3>
  <dl>
    <dt><code>C, C c c'</code></dt><dd>Four successive octaves of C. Uppercase C is middle C. A comma lowers a note one octave and an apostrophe raises it one octave.</dd>
    <dt><code>^F</code>, <code>_B</code>, <code>=F</code></dt><dd>F sharp, B flat and F natural. Put the accidental before the letter.</dd>
    <dt><code>C2</code>, <code>C/</code>, <code>C3/2</code></dt><dd>Twice, half and one and a half times the unit length. The same suffixes work on rests such as <code>z2</code>.</dd>
    <dt><code>C&gt;D</code> and <code>(3CDE</code></dt><dd>Lengthen C and shorten D, or fit three notes into the time of two.</dd>
    <dt><code>C-C</code> and <code>(CDE)</code></dt><dd>A tie sustains one pitch. A slur groups notes into a phrase.</dd>
    <dt><code>|</code>, <code>||</code>, <code>|]</code></dt><dd>Bar line, double bar and final bar. Use <code>|:</code> and <code>:|</code> around a repeated passage.</dd>
    <dt><code>w:</code></dt><dd>Place lyrics below the music line. Separate syllables with spaces or hyphens. Use <code>*</code> to skip a note and <code>_</code> to extend a syllable.</dd>
  </dl>
  <h3>Try another tune</h3>
  <details>
    <summary><strong>Accidentals and octaves</strong></summary>
    <p>Compare the raised F with the natural F that follows it.</p>
    <pre><code>X:2
T:Changing colors
M:4/4
L:1/8
K:C
C D E F ^F G =F E | D C G,2 C2 c2 |]</code></pre>
  </details>
  <details>
    <summary><strong>Triplets, rests and dynamics</strong></summary>
    <p><code>!f!</code> marks a loud phrase and <code>!p!</code> a soft echo. Each bar lasts four eighth notes.</p>
    <pre><code>X:3
T:Echo
M:2/4
L:1/8
Q:1/4=84
K:C
!f!(3CDE G2 | !p!(3CDE G z |
C&gt;D E F | G2-G z |]</code></pre>
  </details>
  <details>
    <summary><strong>Chords and arpeggios</strong></summary>
    <p><code>"C"</code> names a chord above the staff. <code>[CEG]</code> plays three pitches together. <code>C E G</code> plays them in sequence.</p>
    <pre><code>X:4
T:Together and apart
M:4/4
L:1/8
K:C
"C"[CEG]4 C E G c | "F"[FAc]4 F A c f |
"G7"[GBdf]4 G B d f | "C"[CEGc]8 |]</code></pre>
  </details>
  <details>
    <summary><strong>Repeats and alternate endings</strong></summary>
    <p>Play the first ending at <code>|1</code>. On the repeat, skip to the second ending at <code>:|2</code>.</p>
    <pre><code>X:5
T:Two endings
M:3/4
L:1/4
K:G
|: G B d | (c B A) |1 D3 :|2 G3 |]</code></pre>
  </details>
  <details>
    <summary><strong>Two voices and clefs</strong></summary>
    <p>Declare each voice with <code>V:</code>. The inline markers <code>[V:1]</code> and <code>[V:2]</code> select the treble and bass parts.</p>
    <pre><code>X:6
T:Duet
M:4/4
L:1/4
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] E G c G | F E D C |]
[V:2] C,2 E,2 | G,2 C,2 |]</code></pre>
  </details>
  <h3>Playback and comments</h3>
  <p>Use <code>%</code> for a comment. A double percent sign starts a directive. Add <code>%%MIDI program 40</code> on its own line after <code>K:C</code> to choose violin. Program numbers run from 0 to 127.</p>
</article>`;
