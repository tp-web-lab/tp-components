::::: tp-markdown-viewer { label="tp-pickers" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-pickers { value="emoji,symbol" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/pickers/pickers.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-pickers");
element1.setAttribute("value", "emoji,symbol");
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Buttons on the left"}
::: tp-pickers { position="left" value="color,formula,icon" }
:::
```
::::
:::::
