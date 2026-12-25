::::: tp-markdown-viewer { label="tp-metronome-playlist" allow-script preserve-source }
:::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-metronome-playlist { dir-songs="/docs/components/metronome-player/examples/songs" }
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/metronome/metronome.js";
import "/components/metronome-playlist/metronome-playlist.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-metronome-playlist");
element1.setAttribute("dir-songs", "/docs/components/metronome-player/examples/songs");
example.append(element1);

document.body.append(example);
:::
```
::::
:::::
