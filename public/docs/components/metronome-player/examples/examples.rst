.. tp-restructuredtext-viewer::
   :label: tp-metronome-player
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-metronome-player::
            :dir-songs: /docs/components/metronome-player/examples/songs

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/metronome/metronome.js";
            import "/components/metronome-player/metronome-player.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-metronome-player");
            element1.setAttribute("dir-songs", "/docs/components/metronome-player/examples/songs");
            example.append(element1);

            document.body.append(example);
