::::: tp-markdown-viewer { label="tp-component-editor" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-component-editor { tag="tp-button" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/component-editor/component-editor.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-component-editor");
element1.setAttribute("tag", "tp-button");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
