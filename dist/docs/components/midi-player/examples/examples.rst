.. tp-restructuredtext-viewer::
   :label: tp-midi-player
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-midi-player::
            :src: /docs/components/midi-player/examples/frere-jacques.mid

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/midi-player/midi-player.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-midi-player");
            element1.setAttribute("src", "/docs/components/midi-player/examples/frere-jacques.mid");
            example.append(element1);

            document.body.append(example);

      .. example:: Slow practice

         .. tp-midi-player::
            :lite:
            :tempo: 50
            :instrument: 73
            :src: /docs/components/midi-player/examples/frere-jacques.mid
