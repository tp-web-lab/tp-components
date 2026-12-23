::::: tp-markdown-viewer { label="tp-word-cloud-viewer" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-word-cloud-viewer { show-code value="Ocean\nWaves, Tide\nReef, Shells, Sand\nCoral, Wind, Salt, Foam" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/word-cloud/word-cloud.js";
import "/components/word-cloud-viewer/word-cloud-viewer.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-word-cloud-viewer");
element1.setAttribute("show-code", "");
element1.setAttribute("value", "Ocean\nWaves, Tide\nReef, Shells, Sand\nCoral, Wind, Salt, Foam");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
