import{TpRenderable as e}from"../components/base/base.js";import{a as t,n,o as r,s as i,t as a}from"./game-header.js";function o(e){return e.trim().toUpperCase().replace(/\s+/g,` `).replace(/\s*\+\s*/g,` + `).replace(/\s*=\s*/g,` = `)}function s(e){return e.trim().replace(/\s+/g,` `).replace(/\s*\+\s*/g,` + `).replace(/\s*=\s*/g,` = `)}function c(e){let[t,n,r]=o(e).split(`=`).map(e=>e?.trim()??``);if(!t||!n||r!==void 0)throw Error(`Cryptarithm equation must contain exactly one = sign`);let i=t.split(`+`).map(e=>e.trim());if(i.length<2||i.some(e=>!/^[A-Z]+$/.test(e)))throw Error(`Cryptarithm equation must be an addition of letter words`);if(!/^[A-Z]+$/.test(n))throw Error(`Cryptarithm result must be a letter word`);return{addends:i,result:n}}function l(e){let t=``,n=[];for(let r=0;r<e.length;r++){let i=e.charAt(r);if(!/\d/.test(i))throw Error(`Cryptarithm solution must be an addition of numbers`);t+=i,e.charAt(r+1)===`!`&&(n.push(t.length-1),r+=1)}return{digits:t,initialIndexes:n}}function u(e){let[t,n,r]=s(e).split(`=`).map(e=>e?.trim()??``);if(!t||!n||r!==void 0)throw Error(`Cryptarithm solution must contain exactly one = sign`);let i=t.split(`+`).map(e=>l(e.trim()));if(i.length<2)throw Error(`Cryptarithm solution must be an addition of numbers`);return{addends:i,result:l(n)}}function d(e,t){let n=c(e),r=u(t);if(n.addends.length!==r.addends.length)throw Error(`Cryptarithm solution must have the same number of addends as the equation`);let i={},a=new Map,l=[],d=new Set,f=new Set;for(let e=0;e<n.addends.length;e++){let t=n.addends[e]??``,o=r.addends[e];if(!o)throw Error(`Cryptarithm solution must have the same number of addends as the equation`);if(t.length!==o.digits.length)throw Error(`Each solution addend must match the corresponding word length`);for(let e=0;e<t.length;e++){let n=t.charAt(e),r=o.digits.charAt(e),s=i[n],c=a.get(r);if(s&&s!==r)throw Error(`Letter ${n} maps to inconsistent digits`);if(c&&c!==n)throw Error(`Digit ${r} is reused by both ${c} and ${n}`);i[n]=r,a.set(r,n),d.has(n)||(d.add(n),l.push(n)),o.initialIndexes.includes(e)&&f.add(n)}}if(n.result.length!==r.result.digits.length)throw Error(`The solution result must match the result word length`);for(let e=0;e<n.result.length;e++){let t=n.result.charAt(e),o=r.result.digits.charAt(e),s=i[t],c=a.get(o);if(s&&s!==o)throw Error(`Letter ${t} maps to inconsistent digits`);if(c&&c!==t)throw Error(`Digit ${o} is reused by both ${c} and ${t}`);i[t]=o,a.set(o,t),d.has(t)||(d.add(t),l.push(t)),r.result.initialIndexes.includes(e)&&f.add(t)}if(l.length>10)throw Error(`Cryptarithm puzzles can use at most 10 distinct letters`);let p=[...new Set([...n.addends.map(e=>e.charAt(0)),n.result.charAt(0)])];if(p.some(e=>i[e]===`0`))throw Error(`Leading letters cannot map to 0`);if(r.addends.reduce((e,t)=>e+BigInt(t.digits),0n)!==BigInt(r.result.digits))throw Error(`Cryptarithm solution does not satisfy the equation`);return{equation:o(e),solution:s(t),addends:n.addends,result:n.result,solutionAddends:r.addends.map(e=>e.digits),solutionResult:r.result.digits,letters:l,leadingLetters:p,solutionByLetter:i,initialLetters:l.filter(e=>f.has(e))}}var f=class{onChange;puzzle=null;boardElement=null;assignments={};history=[];historyIndex=0;showingIncorrect=!1;activeLetter=null;constructor(e={}){this.onChange=e.onChange}initialize(e,t){this.puzzle=d(e,t),this.assignments=p(this.getInitialAssignments()),this.history=[p(this.assignments)],this.historyIndex=0,this.showingIncorrect=!1,this.activeLetter=this.getFirstEditableLetter()}renderBoard(e){this.boardElement=e,this.rerenderBoard(!1)}canUndo(){return this.historyIndex>0}canRedo(){return this.historyIndex<this.history.length-1}undo(){this.canUndo()&&(--this.historyIndex,this.assignments=p(this.history[this.historyIndex]),this.rerenderBoard(!0),this.onChange?.())}redo(){this.canRedo()&&(this.historyIndex+=1,this.assignments=p(this.history[this.historyIndex]),this.rerenderBoard(!0),this.onChange?.())}resetGame(){return this.puzzle?(this.assignments=p(this.getInitialAssignments()),this.history=[p(this.assignments)],this.historyIndex=0,this.showingIncorrect=!1,this.activeLetter=this.getFirstEditableLetter(),this.rerenderBoard(!1),this.onChange?.(),!0):!1}getActiveLetter(){return this.activeLetter}setActiveLetter(e,t=!1){this.activeLetter!==e&&(this.activeLetter=e,this.showingIncorrect&&=!1,this.rerenderBoard(t),this.onChange?.())}setAssignment(e,t){if(!this.puzzle||!this.puzzle.letters.includes(e)||this.puzzle.initialLetters.includes(e))return!1;let n=t===``?``:t.charAt(t.length-1);if(n!==``&&!/^\d$/.test(n)||(this.assignments[e]??``)===n)return!1;let r=p(this.assignments);return n===``?delete r[e]:r[e]=n,this.assignments=r,this.pushHistory(r),this.rerenderBoard(!0),this.onChange?.(),!0}showIncorrectAssignments(){return this.showingIncorrect=!0,this.rerenderBoard(!1),this.onChange?.(),this.countIncorrectLetters()>0}hideIncorrectAssignments(){return this.showingIncorrect?(this.showingIncorrect=!1,this.rerenderBoard(!1),this.onChange?.(),!0):!1}isShowingIncorrectAssignments(){return this.showingIncorrect}clearIncorrectAssignments(){let e=this.puzzle;if(!e)return!1;let t=p(this.assignments),n=!1;for(let r of e.letters){let i=t[r];if(i!==void 0&&i!==e.solutionByLetter[r]){if(e.initialLetters.includes(r))continue;delete t[r],n=!0}}return n?(this.assignments=t,this.pushHistory(t),this.showingIncorrect=!1,this.rerenderBoard(!0),this.onChange?.(),!0):!1}showLetter(e=this.activeLetter){let t=this.puzzle;if(!t)return!1;let n=e&&t.letters.includes(e)&&!t.initialLetters.includes(e)?e:t.letters.find(e=>!t.initialLetters.includes(e)&&this.assignments[e]!==t.solutionByLetter[e])??null;return n?this.setAssignment(n,t.solutionByLetter[n]??``):!1}showSolution(){let e=this.puzzle;if(!e)return!1;let t={...p(this.getInitialAssignments()),...p(e.solutionByLetter)};return m(this.assignments,t,e.letters)?!1:(this.assignments=t,this.pushHistory(t),this.showingIncorrect=!1,this.rerenderBoard(!1),this.onChange?.(),!0)}countEmptyLetters(){let e=this.puzzle;return e?e.letters.filter(t=>!e.initialLetters.includes(t)&&(this.assignments[t]??``)===``).length:0}countIncorrectLetters(){let e=this.puzzle;return e?e.letters.filter(t=>{let n=this.assignments[t];return!e.initialLetters.includes(t)&&n!==void 0&&n!==``&&n!==e.solutionByLetter[t]}).length:0}getValidation(){let e=this.puzzle;if(!e)return{isComplete:!1,isSolved:!1,hasDuplicateDigits:!1,hasLeadingZero:!1,equationMatches:!1};let t=e.letters.map(e=>this.assignments[e]??``).filter(e=>e!==``),n=new Set(t).size!==t.length,r=e.leadingLetters.some(e=>this.assignments[e]===`0`),i=e.letters.every(e=>(this.assignments[e]??``)!==``),a=i&&!r&&e.addends.reduce((e,t)=>e+BigInt(this.resolveTerm(t)),0n)===BigInt(this.resolveTerm(e.result));return{isComplete:i,isSolved:i&&!n&&!r&&a&&e.letters.every(t=>this.assignments[t]===e.solutionByLetter[t]),hasDuplicateDigits:n,hasLeadingZero:r,equationMatches:a}}rerenderBoard(e){let t=this.puzzle,n=this.boardElement;if(!t||!n)return;let r=Math.max(t.result.length,...t.addends.map(e=>e.length)),i=t.addends.map((e,t)=>this.renderEquationRow(e,r,t===0?``:`+`)),a=this.renderEquationRow(t.result,r,`=`),o=`${t.addends.map(e=>this.resolveTerm(e,`_`)).join(` + `)} = ${this.resolveTerm(t.result,`_`)}`,s=t.letters.map(e=>{let n=this.assignments[e]??``,r=[`tp-cryptarithm-assignment`];return this.activeLetter===e&&r.push(`current-letter`),t.initialLetters.includes(e)&&r.push(`initial`),this.showingIncorrect&&n!==``&&n!==t.solutionByLetter[e]&&r.push(`incorrect`),`
          <label class="${r.join(` `)}">
            <span class="tp-cryptarithm-assignment-label">${e}</span>
            <input
              class="tp-cryptarithm-assignment-input"
              type="text"
              inputmode="numeric"
              maxlength="1"
              data-letter="${e}"
              value="${h(n)}"
              ${t.initialLetters.includes(e)?`readonly`:``}
              aria-label="Digit for ${e}"
            >
          </label>
        `}).join(``);n.innerHTML=`
      <div class="tp-cryptarithm-equation" style="--tp-cryptarithm-cols: ${r};">
        ${i.join(``)}
        <div class="tp-cryptarithm-result-separator"></div>
        ${a}
      </div>
      <div class="tp-cryptarithm-preview">${h(o)}</div>
      <div class="tp-cryptarithm-assignments">${s}</div>
    `;for(let e of n.querySelectorAll(`.tp-cryptarithm-assignment-input`))e.addEventListener(`focus`,()=>{let t=e.dataset.letter??null;this.setActiveLetter(t,!0)}),e.addEventListener(`click`,()=>{let t=e.dataset.letter??null;this.setActiveLetter(t,!0)}),e.addEventListener(`input`,()=>{let n=e.dataset.letter??``;if(t.initialLetters.includes(n)){e.value=this.assignments[n]??``;return}let r=e.value.trim(),i=r===``?``:r.charAt(r.length-1);if(!/^\d?$/.test(i)){e.value=``,this.setAssignment(n,``);return}this.setAssignment(n,i)}),e.addEventListener(`keydown`,n=>{let r=e.dataset.letter??``,i=t.letters.indexOf(r);if(n.key===`ArrowLeft`||n.key===`ArrowUp`){n.preventDefault();let e=t.letters.at((i-1+t.letters.length)%t.letters.length)??null;this.setActiveLetter(e,!0)}else if(n.key===`ArrowRight`||n.key===`ArrowDown`){n.preventDefault();let e=t.letters.at((i+1)%t.letters.length)??null;this.setActiveLetter(e,!0)}else n.key===`Delete`&&(n.preventDefault(),this.setAssignment(r,``))});if(e&&this.activeLetter){let e=n.querySelector(`.tp-cryptarithm-assignment-input[data-letter="${this.activeLetter}"]`);e?.focus(),e&&e.value!==``&&e.select()}}renderEquationRow(e,t,n){let r=t-e.length,i=Array.from({length:r},()=>`<div class="tp-cryptarithm-spacer"></div>`).join(``),a=e.split(``).map(e=>{let t=this.assignments[e]??``,n=[`tp-cryptarithm-char`];return e===this.activeLetter&&n.push(`current-letter`),`
          <div class="${n.join(` `)}">
            <span class="tp-cryptarithm-char-symbol">${e}</span>
            <span class="tp-cryptarithm-char-digit">${h(t||` `)}</span>
          </div>
        `}).join(``);return`
      <div class="tp-cryptarithm-equation-row">
        <span class="tp-cryptarithm-operator">${h(n)}</span>
        ${i}
        ${a}
      </div>
    `}resolveTerm(e,t=``){return e.split(``).map(e=>this.assignments[e]??t).join(``)}pushHistory(e){this.history=this.history.slice(0,this.historyIndex+1),this.history.push(p(e)),this.historyIndex=this.history.length-1}getInitialAssignments(){let e=this.puzzle;if(!e)return{};let t={};for(let n of e.initialLetters){let r=e.solutionByLetter[n];r!==void 0&&(t[n]=r)}return t}getFirstEditableLetter(){let e=this.puzzle;return e?e.letters.find(t=>!e.initialLetters.includes(t))??e.letters[0]??null:null}};function p(e){return{...e??{}}}function m(e,t,n){return n.every(n=>(e[n]??``)===(t[n]??``))}function h(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}var g=`tp-md-cryptarithm-styles`,_=`
.tp-cryptarithm {
  box-sizing: border-box;
  display: block;
  font-family: system-ui, -apple-system, sans-serif;
  max-width: 760px;
  margin: 1rem 0;
  padding: 1rem;
  background: #f9f9fb;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.tp-cryptarithm *,
.tp-cryptarithm *::before,
.tp-cryptarithm *::after {
  box-sizing: border-box;
}

.tp-cryptarithm-container {
  display: grid;
  gap: 1rem;
}

.tp-cryptarithm-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tp-cryptarithm-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #223;
}

.tp-cryptarithm-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  flex-wrap: nowrap;
  max-width: 100%;
  overflow-x: auto;
}

.tp-cryptarithm-controls > * {
  flex: 0 0 auto;
}

.tp-cryptarithm-controls > button {
  appearance: none;
  height: 2.25rem;
  padding: 0 0.9rem;
  background: #0b63ce;
  color: white;
  border: 0;
  border-radius: 4px;
  cursor: pointer;
  font: inherit;
}

.tp-cryptarithm-controls > button:disabled {
  background: #c3c7cf;
  cursor: not-allowed;
}

.tp-cryptarithm-controls > select {
  width: auto;
  min-width: 0;
  max-width: none;
  height: 2.25rem;
  padding: 0 0.7rem;
  border: 1px solid #c7d2e0;
  border-radius: 4px;
  background: white;
  color: #223;
  font: inherit;
}

.tp-cryptarithm-board {
  display: grid;
  gap: 1rem;
}

.tp-cryptarithm-equation {
  display: grid;
  gap: 0.2rem;
  justify-content: start;
}

.tp-cryptarithm-equation-row {
  display: grid;
  grid-template-columns: 1.5rem repeat(var(--tp-cryptarithm-cols), minmax(2.4rem, 1fr));
  gap: 0.3rem;
  align-items: stretch;
}

.tp-cryptarithm-operator {
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 1.2rem/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #334155;
}

.tp-cryptarithm-char,
.tp-cryptarithm-spacer {
  min-height: 3.2rem;
}

.tp-cryptarithm-char {
  display: grid;
  grid-template-rows: 1fr 1fr;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  overflow: hidden;
  background: white;
}

.tp-cryptarithm-char.current-letter {
  box-shadow: inset 0 0 0 2px #0b63ce;
}

.tp-cryptarithm-char-symbol,
.tp-cryptarithm-char-digit {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.tp-cryptarithm-char-symbol {
  background: #eef4ff;
  font-weight: 700;
  color: #1e3a8a;
}

.tp-cryptarithm-char-digit {
  color: #1f2937;
  font-weight: 600;
}

.tp-cryptarithm-result-separator {
  height: 0;
  border-top: 2px solid #334155;
  margin: 0.15rem 0 0.2rem 1.8rem;
}

.tp-cryptarithm-preview {
  padding: 0.65rem 0.8rem;
  border-radius: 6px;
  background: #eef4ff;
  color: #1e3a8a;
  font: 600 1rem/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
}

.tp-cryptarithm-assignments {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  align-items: flex-start;
}

.tp-cryptarithm-assignment {
  display: grid;
  grid-template-rows: 1rem 2.4rem;
  flex: 0 0 72px;
  width: 72px;
  gap: 0.35rem;
  padding: 0.65rem;
  border: 1px solid #d6deea;
  border-radius: 6px;
  background: white;
  align-content: start;
}

.tp-cryptarithm-assignment.current-letter {
  border-color: #0b63ce;
  box-shadow: inset 0 0 0 1px #0b63ce;
}

.tp-cryptarithm-assignment.initial {
  background: #dbe7ff;
  border-color: #bfd3fb;
}

.tp-cryptarithm-assignment.incorrect {
  background: #ffebee;
  border-color: #f3b0b7;
}

.tp-cryptarithm-assignment-label {
  font: 700 1rem/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #1f2937;
  text-align: center;
}

.tp-cryptarithm-assignment-input {
  width: 100%;
  height: 2.4rem;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  outline: none;
  text-align: center;
  font: 700 1.1rem/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #111827;
}

.tp-cryptarithm-assignment.initial .tp-cryptarithm-assignment-input {
  background: #f4f8ff;
  color: #1d4f91;
  font-weight: 800;
}

.tp-cryptarithm-assignment-input:focus {
  border-color: #0b63ce;
  box-shadow: 0 0 0 2px rgba(11, 99, 206, 0.18);
}

.tp-cryptarithm-status {
  padding: 0.75rem;
  border-radius: 4px;
  text-align: center;
  font-weight: 500;
  min-height: 1.5rem;
}

.tp-cryptarithm-status.success {
  background: #d4edda;
  color: #155724;
}

.tp-cryptarithm-status.info {
  background: #dbeafe;
  color: #1e3a8a;
}

.tp-cryptarithm-error {
  padding: 1rem;
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
}
`,v=`:where(:root){--tp-cryptarithm-clock-size:.85rem;--tp-cryptarithm-game-icon-size:2em}tp-cryptarithm.tp-cryptarithm{box-sizing:border-box;inline-size:100%;max-inline-size:100%;color:var(--tp-text-body);font-family:var(--tp-font-family);background:var(--tp-paper-color);border:var(--tp-border-width) var(--tp-border-style) var(--tp-neutral-stroke-soft);border-radius:var(--tp-border-radius-lg);display:flow-root}.tp-cryptarithm-shell{gap:1rem;display:grid}.tp-cryptarithm-board{gap:.75rem;display:grid;overflow:auto}.tp-cryptarithm-status{min-height:1.25rem}.tp-cryptarithm-status.success{background:var(--tp-success-fill-soft);color:var(--tp-success-text-on-soft)}.tp-cryptarithm-status.info{color:var(--tp-neutral-text-on-soft);background:var(--tp-neutral-fill-soft)}.tp-cryptarithm-error{color:var(--tp-danger-text-on-soft,#721c24);background:var(--tp-danger-fill-softer,#f8d7da);font-weight:600}.tp-cryptarithm-shell button,.tp-cryptarithm-shell select,.tp-cryptarithm-shell input{font:inherit}.tp-cryptarithm .tp-cryptarithm-assignment{background:var(--tp-neutral-fill-softer);color:var(--tp-text-body);border-color:var(--tp-neutral-stroke-soft);border-radius:var(--tp-border-radius-md)}.tp-cryptarithm .tp-cryptarithm-assignment-label{color:inherit;font-family:var(--tp-font-family-code)}.tp-cryptarithm .tp-cryptarithm-assignment-input{background:var(--tp-paper-color);color:var(--tp-text-body);border-color:var(--tp-neutral-stroke-mid);border-radius:var(--tp-border-radius-sm)}.tp-cryptarithm .tp-cryptarithm-assignment.initial,.tp-cryptarithm .tp-cryptarithm-assignment.initial .tp-cryptarithm-assignment-input,.tp-cryptarithm .tp-cryptarithm-char-symbol{background:var(--tp-brand-fill-soft);color:var(--tp-brand-text-on-soft);border-color:var(--tp-brand-stroke-soft)}.tp-cryptarithm .tp-cryptarithm-assignment.initial .tp-cryptarithm-assignment-label{color:var(--tp-brand-text-on-soft)}.tp-cryptarithm .tp-cryptarithm-assignment.current-letter{border-color:var(--tp-brand-stroke-mid);box-shadow:inset 0 0 0 1px var(--tp-brand-stroke-mid)}.tp-cryptarithm .tp-cryptarithm-assignment.incorrect,.tp-cryptarithm .tp-cryptarithm-assignment.incorrect .tp-cryptarithm-assignment-input{background:var(--tp-danger-fill-soft);color:var(--tp-danger-text-on-soft);border-color:var(--tp-danger-stroke-mid)}.tp-cryptarithm .tp-cryptarithm-assignment-input:focus{border-color:var(--tp-brand-stroke-mid);box-shadow:0 0 0 var(--tp-focus-width) var(--tp-focus-color)}.tp-cryptarithm .tp-cryptarithm-operator{color:var(--tp-text-body)}.tp-cryptarithm .tp-cryptarithm-result-separator{border-color:var(--tp-neutral-stroke-mid)}.tp-cryptarithm .tp-cryptarithm-preview{background:var(--tp-neutral-fill-softer);color:var(--tp-neutral-text-on-soft);border-radius:var(--tp-border-radius-md)}tp-cryptarithm:fullscreen{container-type:size}tp-cryptarithm:fullscreen .tp-cryptarithm-container{grid-template-rows:auto minmax(0,1fr) auto;block-size:100%}tp-cryptarithm:fullscreen .tp-cryptarithm-board{grid-template:minmax(6rem,1fr) auto auto/minmax(0,1fr)}tp-cryptarithm:fullscreen .tp-cryptarithm-equation{flex-direction:column;justify-content:center;display:flex;container-type:size}tp-cryptarithm:fullscreen .tp-cryptarithm-equation-row{flex:0 1 calc(125cqi / (var(--tp-cryptarithm-cols) + .65));justify-content:center;gap:0;min-block-size:0;display:flex;container-type:size}tp-cryptarithm:fullscreen .tp-cryptarithm-equation-row>*{flex:0 0 min(80cqb, calc(100cqi / (var(--tp-cryptarithm-cols) + .65)));min-block-size:0;min-inline-size:0;font-size:35cqb;line-height:1}tp-cryptarithm:fullscreen .tp-cryptarithm-equation-row>.tp-cryptarithm-operator{flex-basis:min(52cqb, calc(65cqi / (var(--tp-cryptarithm-cols) + .65)))}tp-cryptarithm:fullscreen .tp-cryptarithm-result-separator{display:none}tp-cryptarithm:fullscreen .tp-cryptarithm-equation-row:last-child>*{border-block-start:2px solid}tp-cryptarithm:fullscreen .tp-cryptarithm-preview{text-align:center;overflow-wrap:anywhere}tp-cryptarithm:fullscreen .tp-cryptarithm-assignments{justify-content:center}@container (aspect-ratio>=3/2) and (width>=38rem){tp-cryptarithm:fullscreen .tp-cryptarithm-board{grid-template:minmax(0,1fr) auto minmax(0,max-content) minmax(0,1fr)/minmax(0,1fr) min(32%,18rem)}tp-cryptarithm:fullscreen .tp-cryptarithm-equation{grid-area:1/1/-1/2}tp-cryptarithm:fullscreen .tp-cryptarithm-preview{grid-area:2/2}tp-cryptarithm:fullscreen .tp-cryptarithm-assignments{grid-area:3/2;gap:.35rem;overflow:auto}tp-cryptarithm:fullscreen .tp-cryptarithm-assignment{flex-basis:2.8rem;grid-template-rows:auto auto;gap:.15rem;padding:.25rem}tp-cryptarithm:fullscreen .tp-cryptarithm-assignment-input{height:1.8rem}}`,y=class extends e{static componentStyle=[{id:g,cssText:_},{id:`${g}-component`,cssText:v}];engine=null;boardElement=null;statusElement=null;connectedCallback(){super.connectedCallback(),this.classList.add(`tp-cryptarithm`);let e=this.readPuzzleDefinition();if(!e){this.renderError(`Empty cryptarithm puzzle`);return}if(new Set(e.equation.toUpperCase().match(/[A-Z]/g)??[]).size>10){this.renderError(`Cryptarithm puzzles can use at most 10 distinct letters`);return}try{this.engine=new f({onChange:()=>this.updateStatus()}),this.engine.initialize(e.equation,e.solution),this.render()}catch(e){this.renderError(e instanceof Error?e.message:String(e))}}readPuzzleDefinition(){let e=this.getAttribute(`equation`)?.trim()||this.dataset.cryptarithmEquation?.trim()||``,t=this.getAttribute(`solution`)?.trim()||this.dataset.cryptarithmSolution?.trim()||``;if(e!==``&&t!==``)return{equation:e,solution:t};let n=this.querySelector(`dl`);if(!n)return null;let r=``,i=``,a=``;for(let e of n.children)if(e.tagName===`DT`)a=e.textContent?.trim().toLowerCase()??``;else if(e.tagName===`DD`){let t=e.textContent?.trim()??``;a===`equation`?r=t:a===`solution`&&(i=t)}return r===``||i===``?null:{equation:r,solution:i}}render(){if(!this.engine)return;let e=document.createElement(`div`);e.className=`tp-cryptarithm-container`;let t=document.createElement(`div`);this.boardElement=document.createElement(`div`),this.boardElement.className=`tp-cryptarithm-board`,this.statusElement=document.createElement(`div`),this.statusElement.className=`tp-cryptarithm-status`,e.append(t,this.boardElement,this.statusElement),this.replaceChildren(e),n(this,{name:`Cryptarithm`,icon:`cryptarithm`,target:t,reset:()=>this.reset(),undo:()=>this.undo(),redo:()=>this.redo(),canUndo:()=>this.engine?.canUndo()??!1,canRedo:()=>this.engine?.canRedo()??!1,help:()=>[{id:`show-incorrect`,label:`Show all incorrect letters`,run:()=>this.showIncorrect()},{id:`clear-incorrect`,label:`Clear the incorrect letters`,run:()=>this.clearIncorrect()},{id:`show-letter`,label:`Show the letter`,run:()=>this.revealLetter()},{id:`show-solution`,label:`Show the solution`,run:()=>this.revealSolution()}]});for(let t of[`undo`,`redo`])e.querySelector(`tp-icon-button[data-game-command="${t}"]`)?.classList.add(`tp-cryptarithm-${t}`);e.addEventListener(`mousedown`,e=>{e.target instanceof Element&&e.target.closest(`.tp-cryptarithm-undo, .tp-cryptarithm-redo`)&&e.preventDefault()},!0),this.engine.renderBoard(this.boardElement),this.boardElement.addEventListener(`click`,e=>{let t=e.target;if(!(t instanceof Element))return;let n=t.closest(`.tp-cryptarithm-char`)?.querySelector(`.tp-cryptarithm-char-symbol`)?.textContent?.trim()??``;n&&this.selectLetter(n)}),this.updateStatus()}updateStatus(){if(!this.engine||!this.statusElement)return;let e=this.engine.getValidation();if(a(this,this.engine.canUndo(),e.isComplete),i(this),this.statusElement.className=`tp-cryptarithm-status`,e.isSolved){this.statusElement.textContent=`✓ Solved!`,this.statusElement.classList.add(`success`);return}let t=[],n=this.engine.countEmptyLetters(),r=this.engine.countIncorrectLetters();this.engine.isShowingIncorrectAssignments()&&r>0?t.push(`${r} incorrect letter${r===1?``:`s`} shown`):t.push(`${n} empty letter${n===1?``:`s`}`),e.hasDuplicateDigits&&t.push(`duplicate digits`),e.hasLeadingZero&&t.push(`leading digit cannot be 0`),e.isComplete&&!e.equationMatches&&t.push(`equation mismatch`),this.statusElement.textContent=t.join(` · `),this.statusElement.classList.add(`info`)}renderError(e){this.innerHTML=`<div class="tp-cryptarithm-error">Error: ${e}</div>`}selectLetter(e){if(!/^[A-Z]$/.test(e))return;let t=`.tp-cryptarithm-assignment-input[data-letter="${e}"]`;this.boardElement?.querySelector(t)&&(this.engine?.setActiveLetter(e,!0),this.boardElement.querySelector(t)?.focus())}setAssignment(e,t){return this.engine?.setAssignment(e,t)??!1}reset(){this.applyAssistance(`reset-game`)}showIncorrect(){this.applyAssistance(`show-incorrect`)}clearIncorrect(){this.applyAssistance(`clear-incorrect`)}revealLetter(){this.applyAssistance(`show-letter`)}revealSolution(){this.applyAssistance(`show-solution`)}undo(){this.engine?.undo(),this.updateStatus()}redo(){this.engine?.redo(),this.updateStatus()}applyAssistance(e){if(this.engine){switch(e){case`reset-game`:this.engine.resetGame();break;case`show-incorrect`:this.engine.showIncorrectAssignments();break;case`clear-incorrect`:this.engine.clearIncorrectAssignments();break;case`show-letter`:this.engine.showLetter();break;case`show-solution`:this.engine.showSolution();break;default:break}this.updateStatus()}}toggleHelp(){r(this)}showRules(){t(this)}};customElements.get(`tp-cryptarithm`)||customElements.define(`tp-cryptarithm`,y);export{y as t};
//# sourceMappingURL=cryptarithm.js.map