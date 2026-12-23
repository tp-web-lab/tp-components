.. tp-restructuredtext-viewer::
   :label: tp-beamer-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-beamer-viewer::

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
            import "/components/beamer-viewer/beamer-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-beamer-viewer");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/beamer");
            element2.textContent = "\n    \\begin{frame}{Observe}\n      Look.\n      \\pause\n      \\begin{tikzpicture}\n        \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n        \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n        \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n        \\draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x});\n        \\fill[brand] (0,0) circle (2.5pt);\n        \\node at (0,-0.8) {$y=x^2$};\n      \\end{tikzpicture}\n    \\end{frame}\n\n    \\begin{frame}{Experiment}\n      Change one variable.\n      \\pause\n      \\begin{tikzpicture}\n        \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n        \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n        \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n        \\draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x+1});\n        \\fill[danger] (0,1) circle (2.5pt);\n        \\node at (0,-0.8) {$y=x^2+1$};\n      \\end{tikzpicture}\n      \\pause\n      What changed?\n    \\end{frame}\n\n    \\begin{frame}{Explain}\n      Compare the results.\n      \\pause\n      \\begin{columns}\n        \\begin{column}{0.333\\textwidth}\n          \\begin{tikzpicture}\n            \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n            \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n            \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n            \\draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x});\n            \\fill[brand] (0,0) circle (2.5pt);\n            \\node at (0,-0.8) {$y=x^2$};\n          \\end{tikzpicture}\n        \\end{column}\n        \\begin{column}{0.333\\textwidth}\n          \\begin{tikzpicture}\n            \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n            \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n            \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n            \\draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x});\n            \\fill[brand] (0,0) circle (2.5pt);\n            \\draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x+1});\n            \\fill[danger] (0,1) circle (2.5pt);\n            \\node at (0,-0.8) {Both curves};\n          \\end{tikzpicture}\n        \\end{column}\n        \\begin{column}{0.333\\textwidth}\n          \\begin{tikzpicture}\n            \\draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};\n            \\draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};\n            \\draw (0.08,1) -- (-0.08,1) node[left] {$1$};\n            \\draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\\x,{\\x*\\x+1});\n            \\fill[danger] (0,1) circle (2.5pt);\n            \\node at (0,-0.8) {$y=x^2+1$};\n          \\end{tikzpicture}\n        \\end{column}\n      \\end{columns}\n      \\pause\n      Adding 1 moves every point of the curve up one unit.\\\\\n      The vertex moves from $(0,0)$ to $(0,1)$, and the parabolic shape stays the same.\n    \\end{frame}\n  ";
            element1.append(element2);
            element1.append(document.createTextNode("\n"));
            example.append(element1);

            document.body.append(example);
