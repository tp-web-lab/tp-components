.. tp-restructuredtext-viewer::
   :label: tp-component-doc
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-component-doc::
            :tag: tp-button

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/component-doc/component-doc.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-component-doc");
            element1.setAttribute("tag", "tp-button");
            example.append(element1);

            document.body.append(example);
