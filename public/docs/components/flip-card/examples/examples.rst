.. tp-restructuredtext-viewer::
   :label: tp-flip-card
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-flip-card::

            1. What is the capital of France?
            2. Paris

      .. example:: Javascript API

         .. script::
            :type: module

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

      .. example:: Hearts suit

         .. role:: example-tp-icon-1(tp-icon)
            :src: /src/components/card/cards/hearts/ha.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Ace of hearts

         .. role:: example-tp-icon-2(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-3(tp-icon)
            :src: /src/components/card/cards/hearts/h2.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Two of hearts

         .. role:: example-tp-icon-4(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-5(tp-icon)
            :src: /src/components/card/cards/hearts/h3.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Three of hearts

         .. role:: example-tp-icon-6(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-7(tp-icon)
            :src: /src/components/card/cards/hearts/h4.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Four of hearts

         .. role:: example-tp-icon-8(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-9(tp-icon)
            :src: /src/components/card/cards/hearts/h5.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Five of hearts

         .. role:: example-tp-icon-10(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-11(tp-icon)
            :src: /src/components/card/cards/hearts/h6.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Six of hearts

         .. role:: example-tp-icon-12(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-13(tp-icon)
            :src: /src/components/card/cards/hearts/h7.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Seven of hearts

         .. role:: example-tp-icon-14(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-15(tp-icon)
            :src: /src/components/card/cards/hearts/h8.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Eight of hearts

         .. role:: example-tp-icon-16(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-17(tp-icon)
            :src: /src/components/card/cards/hearts/h9.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Nine of hearts

         .. role:: example-tp-icon-18(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-19(tp-icon)
            :src: /src/components/card/cards/hearts/h10.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Ten of hearts

         .. role:: example-tp-icon-20(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-21(tp-icon)
            :src: /src/components/card/cards/hearts/hj.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Jack of hearts

         .. role:: example-tp-icon-22(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-23(tp-icon)
            :src: /src/components/card/cards/hearts/hq.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: Queen of hearts

         .. role:: example-tp-icon-24(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         .. role:: example-tp-icon-25(tp-icon)
            :src: /src/components/card/cards/hearts/hk.svg
            :size: 100%
            :style: display: block
            :role: img
            :aria-label: King of hearts

         .. role:: example-tp-icon-26(tp-icon)
            :name: logo-tp
            :size: 10em
            :role: img
            :aria-label: tp-components logo

         Click any card to turn it over. You can also focus a card with Tab and press Enter or Space.

         .. tp-cluster::

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Ace of hearts

               1. :example-tp-icon-1:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-2:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Two of hearts

               1. :example-tp-icon-3:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-4:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Three of hearts

               1. :example-tp-icon-5:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-6:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Four of hearts

               1. :example-tp-icon-7:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-8:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Five of hearts

               1. :example-tp-icon-9:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-10:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Six of hearts

               1. :example-tp-icon-11:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-12:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Seven of hearts

               1. :example-tp-icon-13:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-14:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Eight of hearts

               1. :example-tp-icon-15:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-16:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Nine of hearts

               1. :example-tp-icon-17:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-18:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Ten of hearts

               1. :example-tp-icon-19:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-20:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Jack of hearts

               1. :example-tp-icon-21:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-22:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: Queen of hearts

               1. :example-tp-icon-23:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-24:`logo-tp`

            .. tp-flip-card::
               :button-position: none
               :style: --tp-flip-card-padding: 0
               :aria-label: King of hearts

               1. :example-tp-icon-25:`…`
               2.

                  .. tp-center::
                     :intrinsic:
                     :style: height: 100%; justify-content: center

                     :example-tp-icon-26:`logo-tp`

      .. example:: Question, hint and answer

         .. tp-flip-card::

            1. What is the speed of light in a vacuum?
            2. Hint. Light travels about 300 km in one millisecond.
            3. 299,792,458 m/s
