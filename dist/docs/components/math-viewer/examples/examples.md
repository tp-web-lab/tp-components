::::::: tp-markdown-viewer { label="tp-math-viewer" allow-script preserve-source }
:::::: script { type="tp/markdown" }
``` example {label="Basic usage"}
:::: tp-math-viewer { show-code displaystyle }
::: script { type="tp/math" }
\frac{1}{2}+\frac{1}{3}=\frac{5}{6}
:::
::::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/math/math.js";
import "/components/math-viewer/math-viewer.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-math-viewer");
element1.setAttribute("show-code", "");
element1.setAttribute("displaystyle", "");

const element2 = document.createElement("script");
element2.setAttribute("type", "tp/math");
element2.textContent = "\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}";
element1.append(element2);
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Compare presentation modes"}
::::: section
### mode="default" — Standard controls

Open Code to edit the source, then click Run or press :kbd:Shift{}+:kbd:Enter{} in the editor.

:::: tp-math-viewer { mode="default" }
::: script { type="tp/math" }
\sqrt{x^2+y^2}
:::
::::
:::::

::::: section
### mode="lite" — Compact controls

Open Code to edit the source, then click Run or press :kbd:Shift{}+:kbd:Enter{} in the editor.

:::: tp-math-viewer { mode="lite" }
::: script { type="tp/math" }
\sqrt{x^2+y^2}
:::
::::
:::::

::::: section
### mode="simple" — Editor and rendered output only

Edit the code below, keep the cursor in the editor and press :kbd:Shift{}+:kbd:Enter{} (Return) to run it. This viewer has no Run button.

:::: tp-math-viewer { mode="simple" }
::: script { type="tp/math" }
\sqrt{x^2+y^2}
:::
::::
:::::
```
::::::
:::::::
