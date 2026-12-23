.. tp-restructuredtext-viewer::
   :label: tp-beamer-viewer
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-beamer-viewer::

            .. script::
               :type: tp/beamer

               \begin{frame}{Observe}Look.\pause What changed?\end{frame}\begin{frame}{Experiment}Change one variable.\end{frame}\begin{frame}{Explain}Compare the results.\end{frame}

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/beamer/beamer.js";
            import "/components/beamer-viewer/beamer-viewer.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-beamer-viewer");

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/beamer");
            element2.textContent = "\\begin{frame}{Observe}Look.\\pause What changed?\\end{frame}\\begin{frame}{Experiment}Change one variable.\\end{frame}\\begin{frame}{Explain}Compare the results.\\end{frame}";
            element1.append(element2);
            example.append(element1);

            document.body.append(example);
