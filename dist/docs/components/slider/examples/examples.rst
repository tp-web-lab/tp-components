.. tp-restructuredtext-viewer::
   :label: tp-slider
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-box::
            :style: max-inline-size: 28rem

            .. tp-slider::
               :scrollbar:
               :item-width: 10rem
               :gap: 1rem
               :style: max-block-size: 8rem

               .. tp-box::

                  First

               .. tp-box::

                  Second

               .. tp-box::

                  Third

               .. tp-box::

                  Fourth

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/box/box.js";
            import "/components/slider/slider.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-box");
            element1.setAttribute("style", "max-inline-size: 28rem");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("tp-slider");
            element2.setAttribute("scrollbar", "");
            element2.setAttribute("item-width", "10rem");
            element2.setAttribute("gap", "1rem");
            element2.setAttribute("style", "max-block-size: 8rem");
            element2.append(document.createTextNode("\n    "));

            const element3 = document.createElement("tp-box");
            element3.append(document.createTextNode("First"));
            element2.append(element3);

            const element4 = document.createElement("tp-box");
            element4.append(document.createTextNode("Second"));
            element2.append(element4);

            const element5 = document.createElement("tp-box");
            element5.append(document.createTextNode("Third"));
            element2.append(element5);

            const element6 = document.createElement("tp-box");
            element6.append(document.createTextNode("Fourth"));
            element2.append(element6);
            element2.append(document.createTextNode("\n  "));
            element1.append(element2);
            element1.append(document.createTextNode("\n"));
            example.append(element1);

            document.body.append(example);

      .. example:: Image gallery

         .. role:: example-img-1(img)
            :src: /docs/medias/images/canoe.svg
            :alt: A red canoe on blue water
            :width: 160
            :height: 160

         .. role:: example-img-2(img)
            :src: /docs/medias/images/basketball.svg
            :alt: An orange basketball
            :width: 160
            :height: 160

         .. role:: example-img-3(img)
            :src: /docs/medias/images/walking-shoe.svg
            :alt: A walking shoe
            :width: 160
            :height: 160

         .. role:: example-img-4(img)
            :src: /docs/medias/images/lightsaber.svg
            :alt: A lightsaber
            :width: 160
            :height: 160

         Browse the illustrations by scrolling horizontally. Press Tab to focus the gallery, then use Left/Right Arrow, Home or End.

         .. tp-box::
            :style: max-inline-size: 32rem

            .. tp-slider::
               :scrollbar:
               :item-width: 14rem
               :gap: 1rem
               :aria-label: Illustration gallery

               .. tp-box::

                  .. tp-stack::
                     :style: --tp-stack-gap: 0.5rem

                     :example-img-1:`…`

                     Canoe

               .. tp-box::

                  .. tp-stack::
                     :style: --tp-stack-gap: 0.5rem

                     :example-img-2:`…`

                     Basketball

               .. tp-box::

                  .. tp-stack::
                     :style: --tp-stack-gap: 0.5rem

                     :example-img-3:`…`

                     Walking shoe

               .. tp-box::

                  .. tp-stack::
                     :style: --tp-stack-gap: 0.5rem

                     :example-img-4:`…`

                     Lightsaber
