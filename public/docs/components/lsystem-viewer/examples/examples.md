::::: tp-markdown-viewer { label="tp-lsystem-viewer" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-lsystem-viewer { show-code value="axiom: F\niterations: 3\nangle: 60\nrule: F => F+F--F+F" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/lsystem/lsystem.js";
import "/components/lsystem-viewer/lsystem-viewer.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-lsystem-viewer");
element1.setAttribute("show-code", "");
element1.setAttribute("value", "axiom: F\niterations: 3\nangle: 60\nrule: F => F+F--F+F");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
