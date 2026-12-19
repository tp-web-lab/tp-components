var e={center:String.raw`\begin{center}Centered \textbf{text}.\end{center}`,flushleft:String.raw`\begin{flushleft}Left aligned.\end{flushleft}`,flushright:String.raw`\begin{flushright}Right aligned.\end{flushright}`,quote:String.raw`\begin{quote}First paragraph.

Second paragraph.\end{quote}`,quotation:String.raw`\begin{quotation}First paragraph.

Second paragraph.\end{quotation}`,verse:String.raw`\begin{verse}First line\\Second line

Another stanza.\end{verse}`,minipage:String.raw`\begin{minipage}[t][4cm][b]{0.5\textwidth}A \textbf{small} page.

Second paragraph.\end{minipage}`,tabbing:String.raw`\begin{tabbing}Long heading\=Second column\kill
Name\>Value\\
Alpha\>12\\
Beta\>24
\end{tabbing}`,verbatim:String.raw`\begin{verbatim}
  <tag> & literal \commands{unbalanced
next line
\end{verbatim}`,figure:String.raw`\begin{figure}[ht]\includegraphics[width=120px]{https://example.org/image.svg}\caption{A figure}\end{figure}`,table:String.raw`\begin{table}[ht]\begin{tabular}{lr}Name & Value\\Alpha & 12\end{tabular}\caption{A table}\end{table}`};function t(e){let t=document.createElement(`div`);t.innerHTML=e;for(let e of t.querySelectorAll(`br`))e.after(document.createTextNode(` `));return{text:t.textContent?.replace(/\s+/g,``),paragraphs:[...t.querySelectorAll(`p`)].filter(e=>!e.closest(`td,th,caption,figcaption`)).map(e=>e.textContent?.replace(/\s+/g,` `).trim()),blockquotes:t.querySelectorAll(`blockquote`).length,lines:t.querySelectorAll(`br`).length,code:[...t.querySelectorAll(`pre`)].map(e=>e.textContent),semantic:[...t.querySelectorAll(`[class*="tp-align-"],.tp-quotation,.tp-verse,.tp-minipage,.tp-tabbing,.tp-tabbing-guide`)].map(e=>({tag:e.localName,classes:[...e.classList].filter(e=>/^tp-(align|quotation|verse|minipage|tabbing)/.test(e)).sort(),position:e.getAttribute(`data-tp-position`),inner:e.getAttribute(`data-tp-inner-position`),width:e.style.width,height:e.style.height})),cells:[...t.querySelectorAll(`td,th`)].map(e=>e.textContent?.trim()),captions:[...t.querySelectorAll(`caption,figcaption`)].map(e=>e.textContent?.trim())}}export{e as textEnvironmentExamples,t as textEnvironmentSignature};
//# sourceMappingURL=markup-text-environment-fixtures.js.map