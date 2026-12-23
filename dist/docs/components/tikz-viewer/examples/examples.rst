.. tp-restructuredtext-viewer::
   :label: tp-tikz-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-tikz-viewer::

            .. script::
               :type: tp/tikz

               \draw[blue,thick] (0,0) -- (3,0) -- (1,2) -- cycle;

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/tikz/tikz.js";
            import "/components/tikz-viewer/tikz-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-tikz-viewer");

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/tikz");
            element2.textContent = "\\draw[blue,thick] (0,0) -- (3,0) -- (1,2) -- cycle;";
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

            .. tp-tikz-viewer::
               :mode: default

               .. script::
                  :type: tp/tikz

                  \draw[blue, thick] (0,0) rectangle (2,1);
                  \fill[orange] (1,0.5) circle (0.25);

         .. section::

            .. heading-level:: 3

            mode="lite" — Compact controls
            ==============================

            Open Code to edit the source, then click Run or press :example-kbd-3:`Shift`\ +\ :example-kbd-4:`Enter` in the editor.

            .. tp-tikz-viewer::
               :mode: lite

               .. script::
                  :type: tp/tikz

                  \draw[blue, thick] (0,0) rectangle (2,1);
                  \fill[orange] (1,0.5) circle (0.25);

         .. section::

            .. heading-level:: 3

            mode="simple" — Editor and rendered output only
            ===============================================

            Edit the code below, keep the cursor in the editor and press :example-kbd-5:`Shift`\ +\ :example-kbd-6:`Enter` (Return) to run it. This viewer has no Run button.

            .. tp-tikz-viewer::
               :mode: simple

               .. script::
                  :type: tp/tikz

                  \draw[blue, thick] (0,0) rectangle (2,1);
                  \fill[orange] (1,0.5) circle (0.25);
