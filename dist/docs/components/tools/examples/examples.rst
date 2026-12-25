.. tp-restructuredtext-viewer::
   :label: tp-tools
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-tools::
            :value: sources,calculator,post-it,code,zip
            :url: https://github.com/tp-web-lab/tp-components

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/tools/tools.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-tools");
            element1.setAttribute("value", "sources,calculator,post-it,code,zip");
            element1.setAttribute("url", "https://github.com/tp-web-lab/tp-components");
            example.append(element1);

            document.body.append(example);

      .. example:: Buttons on the left

         .. tp-tools::
            :position: left
            :value: calculator,post-it,code,zip
