/**
 * @module utilities/testing/markup-media-rst-fixtures
 * @summary Media conversion cases for reStructuredText.
 */
/** Media examples used to check reStructuredText conversions. */
export declare const mediaRstCases: readonly [{
    readonly name: "Simple media";
    readonly html: "<video src=\"/medias/video/chute-eau.mp4\" controls preload=\"metadata\" aria-label=\"Waterfall\" width=\"240\" poster=\"/medias/image/canoe.svg\" muted loop></video><audio src=\"/medias/audio/glass-break.mp3\" controls preload=\"none\" aria-label=\"Sound\"></audio>";
}, {
    readonly name: "Sources and tracks";
    readonly html: "<video controls width=\"240\"><source src=\"/medias/video/chute-eau.mp4\" type=\"video/mp4\"><source src=\"/medias/video/chute-eau.mp4?alternative\" type=\"video/mp4\"><track kind=\"subtitles\" srclang=\"en\" label=\"English\" default src=\"/docs/components/markup-converter/examples/comparison-captions.vtt\"><track kind=\"captions\" srclang=\"fr\" label=\"French\" src=\"/docs/components/markup-converter/examples/comparison-captions.vtt?fr\"></video>";
}, {
    readonly name: "Literal code";
    readonly html: "<pre class=\"tp-dark\"><code class=\"language-python\">  if ready:\n\tprint(\"ready\")\n  \n</code></pre>";
}, {
    readonly name: "Numbered literal code";
    readonly html: "<tp-code-editor readonly line-numbers line-number-start=\"20\" language=\"python\" value=\"  if ready:&#10;&#9;print(1)&#10;  \"></tp-code-editor>";
}, {
    readonly name: "Heading levels";
    readonly html: "<h2 id=\"a\">First</h2><p>Text.</p><h4 id=\"b\">Child</h4><h3 id=\"c\">Sibling</h3><h6 id=\"d\">Deep</h6><p><a href=\"#b\">Child</a></p>";
}];
/** Extracts comparable media properties from rendered HTML. */
export declare function mediaRstSignature(html: string): {
    media: {
        tag: string;
        src: string;
        label: string | null;
        preload: string | null;
        poster: string;
        width: string;
        controls: boolean;
        muted: boolean;
        loop: boolean;
        children: {
            tag: string;
            attrs: any;
        }[];
    }[];
    anchors: string[];
    code: {
        text: string;
        start: string | null;
        theme: string;
    }[];
    headings: {
        tag: string;
        text: string;
    }[];
};
