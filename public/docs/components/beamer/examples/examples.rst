.. tp-restructuredtext-viewer::
   :label: tp-beamer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-beamer::

            .. script::
               :type: tp/beamer

               \begin{frame}{Observe}
                 Look.
                 \pause
                 \begin{tikzpicture}
                   \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
                   \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
                   \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
                   \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
                   \fill[brand] (0,0) circle (2.5pt);
                   \node at (0,-0.8) {$y=x^2$};
                 \end{tikzpicture}
               \end{frame}

               \begin{frame}{Experiment}
                 Change one variable.
                 \pause
                 \begin{tikzpicture}
                   \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
                   \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
                   \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
                   \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
                   \fill[danger] (0,1) circle (2.5pt);
                   \node at (0,-0.8) {$y=x^2+1$};
                 \end{tikzpicture}
                 \pause
                 What changed?
               \end{frame}

               \begin{frame}{Explain}
                 Compare the results.
                 \pause
                 \begin{columns}
                   \begin{column}{0.333\textwidth}
                     \begin{tikzpicture}
                       \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
                       \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
                       \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
                       \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
                       \fill[brand] (0,0) circle (2.5pt);
                       \node at (0,-0.8) {$y=x^2$};
                     \end{tikzpicture}
                   \end{column}
                   \begin{column}{0.333\textwidth}
                     \begin{tikzpicture}
                       \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
                       \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
                       \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
                       \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
                       \fill[brand] (0,0) circle (2.5pt);
                       \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
                       \fill[danger] (0,1) circle (2.5pt);
                       \node at (0,-0.8) {Both curves};
                     \end{tikzpicture}
                   \end{column}
                   \begin{column}{0.333\textwidth}
                     \begin{tikzpicture}
                       \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
                       \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
                       \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
                       \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
                       \fill[danger] (0,1) circle (2.5pt);
                       \node at (0,-0.8) {$y=x^2+1$};
                     \end{tikzpicture}
                   \end{column}
                 \end{columns}
                 \pause
                 Adding 1 moves every point of the curve up one unit.\\
                 The vertex moves from $(0,0)$ to $(0,1)$, and the parabolic shape stays the same.
               \end{frame}

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/beamer/beamer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-beamer");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/beamer");
            element2.textContent = "\n    \\begin{frame}{Observe}\n      Look.\n      \\pause\n      \\begin{tikzpicture}\n        \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n        \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n        \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n        \\draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x});\n        \\fill[brand] (0,0) circle (2.5pt);\n        \\node at (0,-0.8) {$y=x^2$};\n      \\end{tikzpicture}\n    \\end{frame}\n\n    \\begin{frame}{Experiment}\n      Change one variable.\n      \\pause\n      \\begin{tikzpicture}\n        \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n        \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n        \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n        \\draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x+1});\n        \\fill[danger] (0,1) circle (2.5pt);\n        \\node at (0,-0.8) {$y=x^2+1$};\n      \\end{tikzpicture}\n      \\pause\n      What changed?\n    \\end{frame}\n\n    \\begin{frame}{Explain}\n      Compare the results.\n      \\pause\n      \\begin{columns}\n        \\begin{column}{0.333\\textwidth}\n          \\begin{tikzpicture}\n            \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n            \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n            \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n            \\draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x});\n            \\fill[brand] (0,0) circle (2.5pt);\n            \\node at (0,-0.8) {$y=x^2$};\n          \\end{tikzpicture}\n        \\end{column}\n        \\begin{column}{0.333\\textwidth}\n          \\begin{tikzpicture}\n            \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n            \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n            \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n            \\draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x});\n            \\fill[brand] (0,0) circle (2.5pt);\n            \\draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x+1});\n            \\fill[danger] (0,1) circle (2.5pt);\n            \\node at (0,-0.8) {Both curves};\n          \\end{tikzpicture}\n        \\end{column}\n        \\begin{column}{0.333\\textwidth}\n          \\begin{tikzpicture}\n            \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n            \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n            \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n            \\draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x+1});\n            \\fill[danger] (0,1) circle (2.5pt);\n            \\node at (0,-0.8) {$y=x^2+1$};\n          \\end{tikzpicture}\n        \\end{column}\n      \\end{columns}\n      \\pause\n      Adding 1 moves every point of the curve up one unit.\\\\\n      The vertex moves from $(0,0)$ to $(0,1)$, and the parabolic shape stays the same.\n    \\end{frame}\n  ";
            element1.append(element2);
            element1.append(document.createTextNode("\n"));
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
