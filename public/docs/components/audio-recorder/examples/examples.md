:::::: tp-markdown-viewer { label="tp-audio-recorder" allow-script preserve-source }
::::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-audio-recorder
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/audio-recorder/audio-recorder.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-audio-recorder");
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Speaker notes"}
::: tp-audio-recorder { lang="en-GB" value="Look at the square on the grid. Each side is two units long. Count the little squares inside. There are four. What do you think will happen to the area if we double the length of each side?" }
:::
```

``` example {label="Spoken answer"}
:::: tp-fill-blank-question { open }
Title
:
  A spoken answer

Answers
:
  1. blue

Prompt
:
  Say the word “blue”. Stop recording, review the transcript and submit. Recognition may use an online service; you can also type the answer.

Form
:
  ::: tp-audio-recorder { transcript="#spoken-answer" lang="en-US" }
  :::

  ::: tp-textfield { id="spoken-answer" name="color" clearable regexp="blue[.!?]?" label="Your answer" }
  :::

Solution
:
  blue
::::
```
:::::
::::::
