.. tp-restructuredtext-viewer::
   :label: tp-metronome-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-metronome-viewer::
            :show-code:
            :src: /docs/components/metronome/examples/prompts.song

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/metronome/metronome.js";
            import "/components/metronome-viewer/metronome-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-metronome-viewer");
            element1.setAttribute("show-code", "");
            element1.setAttribute("src", "/docs/components/metronome/examples/prompts.song");
            example.append(element1);

            document.body.append(example);
