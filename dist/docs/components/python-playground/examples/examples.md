::::: tp-markdown-viewer { label="tp-python-playground" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-python-playground { src="/docs/components/_shared/intro-projects/python.json" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/python/python.js";
import "/components/python-playground/python-playground.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-python-playground");
element1.setAttribute("src", "/docs/components/_shared/intro-projects/python.json");
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Automatic NumPy loading"}
The external Python file imports NumPy directly. No package list or manual loading code is needed.

The initial output is mean 5, total 20 and maximum 8. Open the source editor, change samples to \[10, 20, 30\], then press :kbd:Shift{}+:kbd:Enter{} to run again.

::: tp-python-playground { src="/docs/components/_shared/single-source/numpy-statistics.py" }
:::
```

``` example {label="Automatic Matplotlib loading"}
Matplotlib and NumPy load from the Python imports. The graph is displayed by `plt.show()`; no package list or manual loading code is needed.

Open the source editor, change the final call from `plot(1)` to `plot(2)`, then press :kbd:Shift{}+:kbd:Enter{}. The amplitude doubles on the same vertical scale.

::: tp-python-playground { src="/docs/components/_shared/single-source/matplotlib-sine.py" }
:::
```

``` example {label="Single source file"}
::: tp-python-playground { src="/docs/components/_shared/single-source/example.py" }
:::
```

``` example {label="unittest results"}
::: tp-python-playground { src="/docs/components/python-playground/examples/framework-tests.json" }
:::
```
::::
:::::
