.. tp-restructuredtext-viewer::
   :label: tp-color
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         Before the ``tp-box``.

         .. tp-box::

            .. tp-color::

            The selected brand color is scoped to this ``tp-box``.

            ``Inline code uses the selected brand colour.``

         After the ``tp-box``.

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/box/box.js";
            import "/components/color/color.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("p");
            element1.append(document.createTextNode("Before the "));

            const element2 = document.createElement("code");
            element2.append(document.createTextNode("tp-box"));
            element1.append(element2);
            element1.append(document.createTextNode("."));
            example.append(element1);
            example.append(document.createTextNode("\n"));

            const element3 = document.createElement("tp-box");
            element3.append(document.createTextNode("\n  "));

            const element4 = document.createElement("tp-color");
            element3.append(element4);
            element3.append(document.createTextNode("\n  "));

            const element5 = document.createElement("p");
            element5.append(document.createTextNode("The selected brand color is scoped to this "));

            const element6 = document.createElement("code");
            element6.append(document.createTextNode("tp-box"));
            element5.append(element6);
            element5.append(document.createTextNode("."));
            element3.append(element5);
            element3.append(document.createTextNode("\n  "));

            const element7 = document.createElement("code");
            element7.append(document.createTextNode("Inline code uses the selected brand colour."));
            element3.append(element7);
            element3.append(document.createTextNode("\n"));
            example.append(element3);
            example.append(document.createTextNode("\n"));

            const element8 = document.createElement("p");
            element8.append(document.createTextNode("After the "));

            const element9 = document.createElement("code");
            element9.append(document.createTextNode("tp-box"));
            element8.append(element9);
            element8.append(document.createTextNode("."));
            example.append(element8);

            document.body.append(example);

      .. example:: Local color scope

         .. tp-box::

            .. tp-color::

            .. tp-callout::
               :variant: brand

               The selected brand color is scoped to this box.

      .. example:: Change event

         .. section::
            :id: color-event-target

            .. tp-color::
               :anchor: #color-event-target

            Choose a brand color to emit
            ``tp-color-change``
            .

            .. tp-callout::
               :variant: brand

               This callout follows the selected brand color.

         .. tp-console::

         .. script::
            :type: module

            customElements.whenDefined('tp-console').then(() => {
              const section = document.querySelector('#color-event-target');
              const output = document.querySelector('tp-console');
              output.redirectConsoleToSelf();
              section?.addEventListener('tp-color-change', (event) => {
              console.info('tp-color-change', {
                preset: event.detail.preset,
                brand: event.detail.brand,
                anchor: event.detail.anchor,
                target: event.detail.target?.id,
              });
              });
            });
