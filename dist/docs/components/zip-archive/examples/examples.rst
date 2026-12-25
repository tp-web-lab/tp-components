.. tp-restructuredtext-viewer::
   :label: tp-zip-archive
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-zip-archive::

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/zip-archive/zip-archive.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-zip-archive");
            example.append(element1);

            document.body.append(example);
