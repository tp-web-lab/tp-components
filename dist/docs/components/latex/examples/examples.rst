.. tp-restructuredtext-viewer::
   :label: tp-latex
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-latex::

            .. script::
               :type: tp/latex

               \section{A first document}
               The area of a circle is $A=\pi r^2$.

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/latex/latex.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-latex");

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/latex");
            element2.textContent = "\\section{A first document}\nThe area of a circle is $A=\\pi r^2$.";
            element1.append(element2);
            example.append(element1);

            document.body.append(example);

      .. example:: Beamer presentation

         .. tp-latex::

            .. script::
               :type: tp/latex

               \documentclass{beamer}
               \title{The derivative}
               \author{TP Web Lab}
               \begin{document}
               \begin{frame}
                 \titlepage
               \end{frame}
               \begin{frame}{From position to velocity}
                 \begin{itemize}
                   \item Position at time $t$ is $s(t)=t^2$.
                   \pause
                   \item Velocity is $v(t)=2t$.
                 \end{itemize}
                 \begin{exampleblock}{At time three}
                   The velocity is $v(3)=6$.
                 \end{exampleblock}
                 \note{Ask for a prediction before revealing the velocity.}
               \end{frame}
               \end{document}
