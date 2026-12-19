::::: tp-markdown-viewer { label="tp-component-api" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-component-api { tag="tp-button" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/component-api/component-api.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-component-api");
element1.setAttribute("tag", "tp-button");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
