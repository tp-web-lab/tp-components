.. tp-restructuredtext-viewer::
   :label: tp-object-tree-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-object-tree-viewer::
            :show-code:

            .. script::
               :type: tp/json

               {"name":"Ada","skills":["Math","Music"]}

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/object-tree/object-tree.js";
            import "/components/object-tree-viewer/object-tree-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-object-tree-viewer");
            element1.setAttribute("show-code", "");

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/json");
            element2.textContent = "{\"name\":\"Ada\",\"skills\":[\"Math\",\"Music\"]}";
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

            .. tp-object-tree-viewer::
               :mode: default

               .. script::
                  :type: tp/json

                  {"planets":["Earth","Mars"]}

         .. section::

            .. heading-level:: 3

            mode="lite" — Compact controls
            ==============================

            Open Code to edit the source, then click Run or press :example-kbd-3:`Shift`\ +\ :example-kbd-4:`Enter` in the editor.

            .. tp-object-tree-viewer::
               :mode: lite

               .. script::
                  :type: tp/json

                  {"planets":["Earth","Mars"]}

         .. section::

            .. heading-level:: 3

            mode="simple" — Editor and rendered output only
            ===============================================

            Edit the code below, keep the cursor in the editor and press :example-kbd-5:`Shift`\ +\ :example-kbd-6:`Enter` (Return) to run it. This viewer has no Run button.

            .. tp-object-tree-viewer::
               :mode: simple

               .. script::
                  :type: tp/json

                  {"planets":["Earth","Mars"]}
