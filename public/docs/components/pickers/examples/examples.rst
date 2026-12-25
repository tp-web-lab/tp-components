.. tp-restructuredtext-viewer::
   :label: tp-pickers
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-pickers::
            :value: emoji,symbol

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/pickers/pickers.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-pickers");
            element1.setAttribute("value", "emoji,symbol");
            example.append(element1);

            document.body.append(example);

      .. example:: Buttons on the left

         .. tp-pickers::
            :position: left
            :value: color,formula,icon
