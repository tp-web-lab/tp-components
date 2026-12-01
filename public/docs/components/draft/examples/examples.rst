.. tp-restructuredtext-viewer::
   :label: tp-draft
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-box::

            .. tp-lorem-ipsum::
               :id: draft-preview
               :length: 5
               :seed: 42

            .. tp-draft::
               :for: draft-preview
               :rotate: -8
               :style: --tp-draft-width: 100%

               DRAFT

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/box/box.js";
            import "/components/draft/draft.js";
            import "/components/lorem-ipsum/lorem-ipsum.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-box");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("tp-lorem-ipsum");
            element2.setAttribute("id", "draft-preview");
            element2.setAttribute("length", "5");
            element2.setAttribute("seed", "42");
            element1.append(element2);
            element1.append(document.createTextNode("\n  "));

            const element3 = document.createElement("tp-draft");
            element3.setAttribute("for", "draft-preview");
            element3.setAttribute("rotate", "-8");
            element3.setAttribute("style", "--tp-draft-width: 100%");
            element3.append(document.createTextNode("DRAFT"));
            element1.append(element3);
            element1.append(document.createTextNode("\n"));
            example.append(element1);

            document.body.append(example);

      .. example:: Full-width stamp and export

         .. tp-draft::
            :id: review-stamp
            :style: --tp-draft-width: 100%; --tp-draft-color: #853749; --tp-draft-border-width: 1px; --tp-draft-border-dasharray: 5 3

            FOR REVIEW

         .. tp-save-image::
            :anchor: #review-stamp
            :filename: for-review

      .. example:: Scaled stamp

         .. tp-draft::
            :rotate: 5
            :scale: 1.5
            :style: --tp-draft-color: seagreen

            APPROVED
