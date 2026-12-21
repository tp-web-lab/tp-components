.. tp-restructuredtext-viewer::
   :label: tp-diagram-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-diagram-viewer::
            :show-code:
            :value: flowchart LR
                 Rain --> River
                 River --> Sea

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/diagram/diagram.js";
            import "/components/diagram-viewer/diagram-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-diagram-viewer");
            element1.setAttribute("show-code", "");
            element1.setAttribute("value", "flowchart LR\n  Rain --> River\n  River --> Sea");
            example.append(element1);

            document.body.append(example);
