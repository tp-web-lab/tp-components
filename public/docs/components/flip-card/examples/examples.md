::::::: tp-markdown-viewer { label="tp-flip-card" allow-script preserve-source }
:::::: script { type="tp/markdown" }
``` example {label="Basic usage"}
::: tp-flip-card
1. What is the capital of France?
2. Paris
:::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/flip-card/flip-card.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-flip-card");
element1.append(document.createTextNode("\n  "));

const element2 = document.createElement("ol");
element2.append(document.createTextNode("\n    "));

const element3 = document.createElement("li");
element3.append(document.createTextNode("What is the capital of France?"));
element2.append(element3);
element2.append(document.createTextNode("\n    "));

const element4 = document.createElement("li");
element4.append(document.createTextNode("Paris"));
element2.append(element4);
element2.append(document.createTextNode("\n  "));
element1.append(element2);
element1.append(document.createTextNode("\n"));
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Hearts suit"}
Click any card to turn it over. You can also focus a card with Tab and press Enter or Space.

::::: tp-cluster
:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Ace of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/ha.svg" size="100%" style="display: block" role="img" aria-label="Ace of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Two of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h2.svg" size="100%" style="display: block" role="img" aria-label="Two of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Three of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h3.svg" size="100%" style="display: block" role="img" aria-label="Three of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Four of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h4.svg" size="100%" style="display: block" role="img" aria-label="Four of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Five of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h5.svg" size="100%" style="display: block" role="img" aria-label="Five of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Six of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h6.svg" size="100%" style="display: block" role="img" aria-label="Six of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Seven of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h7.svg" size="100%" style="display: block" role="img" aria-label="Seven of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Eight of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h8.svg" size="100%" style="display: block" role="img" aria-label="Eight of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Nine of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h9.svg" size="100%" style="display: block" role="img" aria-label="Nine of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Ten of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/h10.svg" size="100%" style="display: block" role="img" aria-label="Ten of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Jack of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/hj.svg" size="100%" style="display: block" role="img" aria-label="Jack of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="Queen of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/hq.svg" size="100%" style="display: block" role="img" aria-label="Queen of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::

:::: tp-flip-card { button-position="none" style="--tp-flip-card-padding: 0" aria-label="King of hearts" }
1. :tp-icon:{src="/src/components/card/cards/hearts/hk.svg" size="100%" style="display: block" role="img" aria-label="King of hearts"}
2. ::: tp-center { intrinsic style="height: 100%; justify-content: center" }
   :tp-icon:{name="logo-tp" size="10em" role="img" aria-label="tp-components logo"}
   :::
::::
:::::
```

``` example {label="Question, hint and answer"}
::: tp-flip-card
1. What is the speed of light in a vacuum?
2. Hint. Light travels about 300 km in one millisecond.
3. 299,792,458 m/s
:::
```
::::::
:::::::
