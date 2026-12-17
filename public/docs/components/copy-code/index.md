<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="copy-code" library="components" size="1.25em"></tp-icon> Copy code

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-copy-code>` element copies the textual content of a target component to the clipboard.

<!-- tp-docgen:introduction:start -->
<tp-box>
  <tp-box id="intro-copy-code"><pre><code>const answer = 6 * 7;</code></pre></tp-box>
  <tp-copy-code for="intro-copy-code"></tp-copy-code>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-copy-code" src="/docs/components/copy-code/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-copy-code></tp-copy-code>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/copy-code/copy-code.js";

  const p = document.createElement("p");
  p.setAttribute("id", "sample");
  p.textContent = "const answer = 42;";
  const component = document.createElement("tp-copy-code");
  component.setAttribute("for", "sample");
  document.body.append(p, component);
  ```
:::::

### Initial configuration

- To announce a successful copy, set `copied-text` to the feedback text.
- To choose the copy-error icon, set `error-icon` to its registered name.
- To copy text from a specific element, set `for` to its ID without a leading `#`.
- To choose the initial copy icon, set `icon` to its registered name.
- To change the size, set `size` to an icon button size such as `s` or `m`.
- To choose the copy-success icon, set `success-icon` to its registered name.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To copy the target source to the clipboard, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

All `pre > code` blocks automatically receive a copy button when the library foundations are initialized, including dynamically loaded content. It appears in the top-right corner on hover or keyboard focus, and remains visible on touch devices. Only the code text is copied. Existing copy controls are preserved; editable content is not enhanced. No additional author markup is required.

Set `for` to the target element ID. The component reports success or failure through `tp-copy-code-success` and `tp-copy-code-error`.

Successful copying temporarily replaces the copy icon with a check mark. No tooltip appears on hover or after copying. The `copied-text` attribute supplies the accessible success label; the idle button is labelled “Copy code”.

```html
<pre id="copy-example"><code>const answer = 42;</code></pre>
<tp-copy-code for="copy-example"></tp-copy-code>
```

#### Copy control

The copy control uses a `tp-icon-button` in light DOM, with the shared button appearance and native keyboard activation. Its icon and accessible label reflect copying success or failure.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-copy-code`. Select **Code** to see or edit the program.

::::: tp-tabs
JavaScript
:

  ::: tp-javascript-viewer { src="./examples/languages/javascript.json" }
  :::

OCaml
:

  ::: tp-ocaml-viewer { src="./examples/languages/ocaml.json" }
  :::

Prolog
:

  ::: tp-prolog-viewer { src="./examples/languages/prolog.json" }
  :::

Python
:

  ::: tp-python-viewer { src="./examples/languages/python.json" }
  :::

Scheme
:

  ::: tp-scheme-viewer { src="./examples/languages/scheme.json" }
  :::

TypeScript
:

  ::: tp-typescript-viewer { src="./examples/languages/typescript.json" }
  :::

:::::

#### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/copy-code/copy-code.js"></script>
  ```

import
: ```js
  import "/path/to/components/copy-code/copy-code.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/copy-code/copy-code.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/copy-code/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-animation
@summary Applies an animation to a target element.
-->
<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-animation>`](#/components/animation/index.md) : Applies an animation to a target element.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
