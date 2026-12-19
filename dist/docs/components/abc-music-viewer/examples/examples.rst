.. tp-restructuredtext-viewer::
   :label: tp-abc-music-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-abc-music-viewer::
            :play:
            :cursor:
            :value: X:1
               K:C
               C D E F G A B c|B A G F E D C2|
               w: c d e f g a b c b a g f e d c

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/abc-music/abc-music.js";
            import "/components/abc-music-viewer/abc-music-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-abc-music-viewer");
            element1.setAttribute("play", "");
            element1.setAttribute("cursor", "");
            element1.setAttribute("value", "X:1\nK:C\nC D E F G A B c|B A G F E D C2|\nw: c d e f g a b c b a g f e d c");
            example.append(element1);

            document.body.append(example);

      .. example:: Internal script

         .. tp-abc-music-viewer::

            .. script::
               :type: tp/abc

               X:1
               K:C
               C D E F G A B c|B A G F E D C2|
               w: c d e f g a b c b a g f e d c

      .. example:: External file

         .. tp-abc-music-viewer::
            :src: /docs/components/abc-music/examples/scale.abc

      .. example:: Playback animation

         .. tp-abc-music-viewer::
            :play:
            :cursor:
            :hide-measure:

            .. script::
               :type: tp/abc

               X:1
               M:4/4
               L:1/4
               Q:1/4=100
               K:C
               C D E F | G A B c | B A G F | E D C2 |
               w: c d e f g a b c b a g f e d c

      .. example:: Violin

         .. tp-abc-music-viewer::
            :play:
            :lite:
            :cursor:
            :instrument: 40
            :src: /docs/components/abc-music/examples/scale.abc

      .. example:: Guitar tablature

         .. tp-abc-music-viewer::
            :play:
            :cursor:
            :tablature: guitar
            :instrument: 24
            :src: /docs/components/abc-music/examples/scale.abc

      .. example:: Sleepers Awake (four voices)

         .. tp-abc-music-viewer::
            :play:
            :cursor:
            :instrument: 48
            :tablature: string-quartet

            .. script::
               :type: tp/abc

               X:1
               T: Sleepers Awake
               M: C
               L: 1/4
               K: G
               V:S name="Violin I"
               V:A name="Violin II"
               V:T name="Viola" clef=alto
               V:B name="Cello" clef=bass
               %
               V:S
               D/|G//A//B/ B/A/ c/B/ D/C/ |: B//G//A/ C/B,/ F/G/ z|D/E/E/F/ F/G/ G,|
               V:A
               z/|DEFG|:D2B,z/D/|G//A//B/ B/A/ c/B/ D/C/|
               V:T
               z/|B,CDG,|:G,F,G,z|B,CDG/G,/|
               V:B
               z/|G,,G,,G,,B,,|:C,D,G,,z|G,,G,,G,,B,,|

      .. example:: Tune book

         .. tp-abc-music-viewer::
            :play:
            :cursor:
            :src: /docs/components/abc-music/examples/tune-book.abc
