::::::: tp-markdown-viewer { label="tp-object-tree-viewer" allow-script preserve-source }
:::::: script { type="tp/markdown" }
``` example {label="Basic usage"}
:::: tp-object-tree-viewer { show-code }
::: script { type="tp/json" }
{"name":"Ada","skills":["Math","Music"]}
:::
::::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/object-tree/object-tree.js";
import "/components/object-tree-viewer/object-tree-viewer.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-object-tree-viewer");
element1.setAttribute("show-code", "");

const element2 = document.createElement("script");
element2.setAttribute("type", "tp/json");
element2.textContent = "{\"name\":\"Ada\",\"skills\":[\"Math\",\"Music\"]}";
element1.append(element2);
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Compare presentation modes"}
::::: section
### mode="default" — Standard controls

Open Code to edit the source, then click Run or press :kbd:Shift{}+:kbd:Enter{} in the editor.

:::: tp-object-tree-viewer { mode="default" }
::: script { type="tp/json" }
{"planets":["Earth","Mars"]}
:::
::::
:::::

::::: section
### mode="lite" — Compact controls

Open Code to edit the source, then click Run or press :kbd:Shift{}+:kbd:Enter{} in the editor.

:::: tp-object-tree-viewer { mode="lite" }
::: script { type="tp/json" }
{"planets":["Earth","Mars"]}
:::
::::
:::::

::::: section
### mode="simple" — Editor and rendered output only

Edit the code below, keep the cursor in the editor and press :kbd:Shift{}+:kbd:Enter{} (Return) to run it. This viewer has no Run button.

:::: tp-object-tree-viewer { mode="simple" }
::: script { type="tp/json" }
{"planets":["Earth","Mars"]}
:::
::::
:::::
```
::::::
:::::::
