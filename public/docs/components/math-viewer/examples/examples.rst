.. tp-restructuredtext-viewer::
   :label: tp-math-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-math-viewer::
            :show-code:
            :displaystyle:

            .. script::
               :type: tp/math

               \frac{1}{2}+\frac{1}{3}=\frac{5}{6}

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/math/math.js";
            import "/components/math-viewer/math-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-math-viewer");
            element1.setAttribute("show-code", "");
            element1.setAttribute("displaystyle", "");

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/math");
            element2.textContent = "\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}";
            element1.append(element2);
            example.append(element1);

            document.body.append(example);

      .. example:: Compare presentation modes

         .. role:: example-kbd-1(kbd)

         .. role:: example-kbd-2(kbd)

         .. role:: example-kbd-3(kbd)

         .. role:: example-kbd-4(kbd)

         .. role:: example-kbd-5(kbd)

         .. role:: example-kbd-6(kbd)

         .. section::

            .. heading-level:: 3

            mode="default" — Standard controls
            ==================================

            Open Code to edit the source, then click Run or press :example-kbd-1:`Shift`\ +\ :example-kbd-2:`Enter` in the editor.

            .. tp-math-viewer::
               :mode: default

               .. script::
                  :type: tp/math

                  \sqrt{x^2+y^2}

         .. section::

            .. heading-level:: 3

            mode="lite" — Compact controls
            ==============================

            Open Code to edit the source, then click Run or press :example-kbd-3:`Shift`\ +\ :example-kbd-4:`Enter` in the editor.

            .. tp-math-viewer::
               :mode: lite

               .. script::
                  :type: tp/math

                  \sqrt{x^2+y^2}

         .. section::

            .. heading-level:: 3

            mode="simple" — Editor and rendered output only
            ===============================================

            Edit the code below, keep the cursor in the editor and press :example-kbd-5:`Shift`\ +\ :example-kbd-6:`Enter` (Return) to run it. This viewer has no Run button.

            .. tp-math-viewer::
               :mode: simple

               .. script::
                  :type: tp/math

                  \sqrt{x^2+y^2}
