.. tp-restructuredtext-viewer::
   :label: tp-lsystem-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-lsystem-viewer::
            :show-code:
            :value: axiom: F
               iterations: 3
               angle: 60
               rule: F => F+F--F+F

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/lsystem/lsystem.js";
            import "/components/lsystem-viewer/lsystem-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-lsystem-viewer");
            element1.setAttribute("show-code", "");
            element1.setAttribute("value", "axiom: F\niterations: 3\nangle: 60\nrule: F => F+F--F+F");
            example.append(element1);

            document.body.append(example);
