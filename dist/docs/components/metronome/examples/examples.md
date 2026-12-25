::::: tp-markdown-viewer { label="tp-metronome" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-metronome { tempo="120" signature="4/4" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/metronome/metronome.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-metronome");
element1.setAttribute("tempo", "120");
element1.setAttribute("signature", "4/4");
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Triple meter"}
::: tp-metronome { tempo="90" signature="3/4" }
:::
```

``` example {label="Singing prompts"}
::: tp-metronome { src="/docs/components/metronome/examples/prompts.song" }
:::
```
::::
:::::
