.. tp-restructuredtext-viewer::
   :label: tp-code-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. _sample-code:

         View the HTML of this paragraph.

         .. tp-code-viewer::
            :for: #sample-code

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/code-viewer/code-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("p");
            element1.setAttribute("id", "sample-code");
            element1.append(document.createTextNode("View the HTML of this paragraph."));
            example.append(element1);
            example.append(document.createTextNode("\n"));

            const element2 = document.createElement("tp-code-viewer");
            element2.setAttribute("for", "#sample-code");
            example.append(element2);

            document.body.append(example);
