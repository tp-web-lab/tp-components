.. tp-restructuredtext-viewer::
   :label: tp-turtle-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-turtle-viewer::
            :show-code:
            :value: repeat(3) {
                 forward 100
                 right 120
               }

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/turtle/turtle.js";
            import "/components/turtle-viewer/turtle-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-turtle-viewer");
            element1.setAttribute("show-code", "");
            element1.setAttribute("value", "repeat(3) {\n  forward 100\n  right 120\n}");
            example.append(element1);

            document.body.append(example);
