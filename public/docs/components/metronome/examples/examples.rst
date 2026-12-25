.. tp-restructuredtext-viewer::
   :label: tp-metronome
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-metronome::
            :tempo: 120
            :signature: 4/4

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/metronome/metronome.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-metronome");
            element1.setAttribute("tempo", "120");
            element1.setAttribute("signature", "4/4");
            example.append(element1);

            document.body.append(example);

      .. example:: Triple meter

         .. tp-metronome::
            :tempo: 90
            :signature: 3/4

      .. example:: Singing prompts

         .. tp-metronome::
            :src: /docs/components/metronome/examples/prompts.song
