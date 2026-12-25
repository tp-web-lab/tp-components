.. tp-restructuredtext-viewer::
   :label: tp-sources
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-box::

            Open the source repository for this library.

            .. tp-sources::
               :url: https://github.com/tp-web-lab/tp-components

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/box/box.js";
            import "/components/sources/sources.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-box");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("p");
            element2.append(document.createTextNode("Open the source repository for this library."));
            element1.append(element2);
            element1.append(document.createTextNode("\n  "));

            const element3 = document.createElement("tp-sources");
            element3.setAttribute("url", "https://github.com/tp-web-lab/tp-components");
            element1.append(element3);
            element1.append(document.createTextNode("\n"));
            example.append(element1);

            document.body.append(example);

      .. example:: Repository providers

         GitHub

         .. tp-sources::
            :url: https://github.com/tp-web-lab/tp-components

         GitLab

         .. tp-sources::
            :url: https://gitlab.com

         Generic Git address (illustrative)

         .. tp-sources::
            :url: https://example.com/project.git
