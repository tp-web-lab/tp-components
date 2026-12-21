::::: tp-markdown-viewer { label="tp-xy-plot-viewer" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-xy-plot-viewer { show-code value="x-axis = [-6, 6]\ny-axis = [-2, 2]\ncurve Sine = function(x, sin(x))" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/xy-plot/xy-plot.js";
import "/components/xy-plot-viewer/xy-plot-viewer.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-xy-plot-viewer");
element1.setAttribute("show-code", "");
element1.setAttribute("value", "x-axis = [-6, 6]\ny-axis = [-2, 2]\ncurve Sine = function(x, sin(x))");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
