.. tp-restructuredtext-viewer::
   :label: tp-xy-plot-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-xy-plot-viewer::
            :show-code:
            :value: x-axis = [-6, 6]
               y-axis = [-2, 2]
               curve Sine = function(x, sin(x))

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/xy-plot/xy-plot.js";
            import "/components/xy-plot-viewer/xy-plot-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-xy-plot-viewer");
            element1.setAttribute("show-code", "");
            element1.setAttribute("value", "x-axis = [-6, 6]\ny-axis = [-2, 2]\ncurve Sine = function(x, sin(x))");
            example.append(element1);

            document.body.append(example);
