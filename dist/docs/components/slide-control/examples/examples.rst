.. tp-restructuredtext-viewer::
   :label: tp-slide-control
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-slide-control::
            :value: timing

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/slide-control/slide-control.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-slide-control");
            element1.setAttribute("value", "timing");
            example.append(element1);

            document.body.append(example);

      .. example:: Speaker notes

         .. tp-beamer::

            .. script::
               :type: tp/beamer

               \begin{frame}{Observe}
                 What happens to a square’s area when its side doubles?
                 \begin{tikzpicture}[scale=0.7]
                   \fill[brand,fill opacity=0.12] (1,1) rectangle (3,3);
                   \draw[tpforeground,opacity=0.3,thin] (-2,-2) grid (6,6);
                   \draw[tpforeground] (-2,6) -- (-2,-2) -- (6,-2);
                   \foreach \i in {-2,-1,...,6} {
                     \draw[tpforeground] (\i,-2) -- (\i,-2.12) node[below] {$\i$};
                     \draw[tpforeground] (-2,\i) -- (-2.12,\i) node[left] {$\i$};
                   }
                   \draw[brand,very thick] (1,1) rectangle (3,3);
                   \node[tpforeground] at (1.5,-3.35) {square (2x2)};
                 \end{tikzpicture}
                 \note[lang=en-GB,engine=kokoro,voice=bf_alice,audio=notes/square-1.wav]{Look at the square on the grid. Each side is two units long. Count the little squares inside. There are four. What do you think will happen to the area if we double the length of each side?}
               \end{frame}
               \begin{frame}{Explain}
                 \only<1>{
                   \begin{tikzpicture}[scale=0.7]
                     \fill[brand,fill opacity=0.12] (0,0) rectangle (4,4);
                     \draw[tpforeground,opacity=0.3,thin] (-2,-2) grid (6,6);
                     \draw[tpforeground] (-2,6) -- (-2,-2) -- (6,-2);
                     \foreach \i in {-2,-1,...,6} {
                       \draw[tpforeground] (\i,-2) -- (\i,-2.12) node[below] {$\i$};
                       \draw[tpforeground] (-2,\i) -- (-2.12,\i) node[left] {$\i$};
                     }
                     \draw[brand,very thick] (0,0) rectangle (4,4);
                     \node[tpforeground] at (1.5,-3.35) {square (4x4)};
                   \end{tikzpicture}
                 }
                 \only<2>{
                   \begin{tikzpicture}[scale=0.7]
                     \fill[brand,fill opacity=0.12] (0,0) rectangle (4,4);
                     \draw[tpforeground,opacity=0.3,thin] (-2,-2) grid (6,6);
                     \draw[tpforeground] (-2,6) -- (-2,-2) -- (6,-2);
                     \foreach \i in {-2,-1,...,6} {
                       \draw[tpforeground] (\i,-2) -- (\i,-2.12) node[below] {$\i$};
                       \draw[tpforeground] (-2,\i) -- (-2.12,\i) node[left] {$\i$};
                     }
                     \draw[brand,very thick] (0,0) rectangle (4,4);
                     \foreach \x in {0,2} {
                       \foreach \y in {0,2} {
                         \draw[danger,thick,dashed] (\x,\y) rectangle ++(2,2);
                       }
                     }
                     \node[tpforeground] at (1.5,-3.35) {The area becomes four times as large.};
                   \end{tikzpicture}
                 }
                 \note<1>[lang=en-GB,engine=kokoro,voice=bm_george,audio=notes/square-2-1.wav]{Now each side is four units long. Imagine placing copies of our first square inside this one, with no gaps or overlaps. How many would fit across? How many rows would we need?}
                 \note<2>[lang=en-GB,engine=kokoro,voice=bf_alice,audio=notes/square-2-2.wav]{Follow the dashed lines. Can you see two squares in the top row and two in the bottom row? That makes four copies of our first square. So when we double the side length, the area becomes four times as large. Did you predict that?}
               \end{frame}
