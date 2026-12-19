::::: tp-markdown-viewer { label="tp-abc-music" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-abc-music { play cursor value="X:1\nK:C\nC D E F G A B c|B A G F E D C2|\nw: c d e f g a b c b a g f e d c" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/abc-music/abc-music.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-abc-music");
element1.setAttribute("play", "");
element1.setAttribute("cursor", "");
element1.setAttribute("value", "X:1\nK:C\nC D E F G A B c|B A G F E D C2|\nw: c d e f g a b c b a g f e d c");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
