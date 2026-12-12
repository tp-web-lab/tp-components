.. tp-restructuredtext-viewer::
   :label: tp-python-playground
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-python-playground::
            :src: /docs/components/_shared/intro-projects/python.json

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/python/python.js";
            import "/components/python-playground/python-playground.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-python-playground");
            element1.setAttribute("src", "/docs/components/_shared/intro-projects/python.json");
            example.append(element1);

            document.body.append(example);

      .. example:: Automatic NumPy loading

         .. role:: example-kbd-1(kbd)

         .. role:: example-kbd-2(kbd)

         The external Python file imports NumPy directly. No package list or manual loading code is needed.

         The initial output is mean 5, total 20 and maximum 8. Open the source editor, change samples to [10, 20, 30], then press :example-kbd-1:`Shift`\ +\ :example-kbd-2:`Enter` to run again.

         .. tp-python-playground::
            :src: /docs/components/_shared/single-source/numpy-statistics.py

      .. example:: Automatic Matplotlib loading

         .. role:: example-kbd-1(kbd)

         .. role:: example-kbd-2(kbd)

         Matplotlib and NumPy load from the Python imports. The graph is displayed by ``plt.show()``; no package list or manual loading code is needed.

         Open the source editor, change the final call from ``plot(1)`` to ``plot(2)``, then press :example-kbd-1:`Shift`\ +\ :example-kbd-2:`Enter`. The amplitude doubles on the same vertical scale.

         .. tp-python-playground::
            :src: /docs/components/_shared/single-source/matplotlib-sine.py

      .. example:: Single source file

         .. tp-python-playground::
            :src: /docs/components/_shared/single-source/example.py

      .. example:: unittest results

         .. tp-python-playground::
            :src: /docs/components/python-playground/examples/framework-tests.json
