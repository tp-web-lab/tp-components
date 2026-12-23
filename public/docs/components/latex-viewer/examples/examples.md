::::::: tp-markdown-viewer { label="tp-latex-viewer" allow-script preserve-source }
:::::: script { type="tp/markdown" }
``` example {label="Basic usage"}
:::: tp-latex-viewer
::: script { type="tp/latex" }
\section{Hello}A formula $x^2$.
:::
::::
```

``` example {label="Javascript API"}
::: script { type="module" }
import "/components/latex/latex.js";
import "/components/latex-viewer/latex-viewer.js";

const example = document.createDocumentFragment();

const element1 = document.createElement("tp-latex-viewer");

const element2 = document.createElement("script");
element2.setAttribute("type", "tp/latex");
element2.textContent = "\\section{Hello}A formula $x^2$.";
element1.append(element2);
example.append(element1);

document.body.append(example);
:::
```

``` example {label="Observe, experiment, explain"}
:::: tp-latex-viewer
::: script { type="tp/latex" }
\documentclass{beamer}
\usepackage{tikz}
\begin{document}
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
\end{document}
:::
::::
```

``` example {label="Compare presentation modes"}
::::: section
### mode="default" — Standard controls

Open Code to edit the source, then click Run or press :kbd:Shift{}+:kbd:Enter{} in the editor.

:::: tp-latex-viewer { mode="default" }
::: script { type="tp/latex" }
\section{Viewer modes}
Change this \textbf{message}, then run the source.
:::
::::
:::::

::::: section
### mode="lite" — Compact controls

Open Code to edit the source, then click Run or press :kbd:Shift{}+:kbd:Enter{} in the editor.

:::: tp-latex-viewer { mode="lite" }
::: script { type="tp/latex" }
\section{Viewer modes}
Change this \textbf{message}, then run the source.
:::
::::
:::::

::::: section
### mode="simple" — Editor and rendered output only

Edit the code below, keep the cursor in the editor and press :kbd:Shift{}+:kbd:Enter{} (Return) to run it. This viewer has no Run button.

:::: tp-latex-viewer { mode="simple" }
::: script { type="tp/latex" }
\section{Viewer modes}
Change this \textbf{message}, then run the source.
:::
::::
:::::
```
::::::
:::::::
