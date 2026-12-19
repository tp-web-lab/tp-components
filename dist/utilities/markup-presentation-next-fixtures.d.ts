/**
 * @module utilities/testing/markup-presentation-next-fixtures
 * @summary Presentation examples and comparisons for markup conversions.
 */
/** Examples covering presentation features across markup languages. */
export declare const presentationCases: readonly [{
    readonly name: "3D image and CSS expressions";
    readonly language: "html";
    readonly source: "<img src=\"/medias/image/canoe.svg\" alt=\"3D\" width=\"120\" style=\"transform:perspective(600px) rotateX(calc(20deg + var(--tilt, 5deg))) rotate3d(1, 1, 0, 30deg) translate3d(clamp(0px, 5vw, 30px), min(10px, 2vw), 20px) scale3d(1, 0.8, 1.2)\">";
}, {
    readonly name: "Matrix3d image";
    readonly language: "html";
    readonly source: "<img src=\"/medias/image/canoe.svg\" alt=\"Matrix\" width=\"120\" style=\"transform:matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 10, 20, 30, 1)\">";
}, {
    readonly name: "Custom cleveref plurals and mixed groups";
    readonly language: "latex";
    readonly source: string;
}, ...{
    name: string;
    language: "latex";
    source: string;
}[], {
    readonly name: "Compound image transforms and attributes";
    readonly language: "html";
    readonly source: "<p>Before <img src=\"/medias/image/canoe.svg\" alt=\"Canoe\" width=\"120\" title=\"A canoe\" id=\"canoe\" class=\"sample\" loading=\"lazy\" decoding=\"async\" fetchpriority=\"low\" srcset=\"images/canoe.svg 1x, ../large/canoe.svg?size=2,wide 2x\" sizes=\"(max-width: 600px) 100vw, 120px\" aria-label=\"Canoe illustration\" data-credit=\"Author\" style=\"transform:translate(12px, -4px) rotate(20deg) scale(0.8, 1.2) skewX(10deg);transform-origin:25% 75%\"> after.</p>";
}, {
    readonly name: "Matrix image transform in table";
    readonly language: "html";
    readonly source: "<table><thead><tr><th>Image</th></tr></thead><tbody><tr><td><img src=\"/medias/image/canoe.svg\" alt=\"Canoe\" width=\"120\" style=\"transform:matrix(1, 0.2, -0.1, 1, 8, 12)\" title=\"Matrix\"></td></tr></tbody></table>";
}, {
    readonly name: "Additional languages and nested quotations";
    readonly language: "latex";
    readonly source: string;
}, {
    readonly name: "Item labels";
    readonly language: "latex";
    readonly source: string;
}, {
    readonly name: "Inline image";
    readonly language: "html";
    readonly source: "<p>Before <img src=\"/medias/image/canoe.svg\" alt=\"Canoe\" width=\"120\" style=\"transform:rotate(-15deg);transform-origin:left top\"> after.</p>";
}, {
    readonly name: "Image origin";
    readonly language: "html";
    readonly source: "<img src=\"/medias/image/canoe.svg\" alt=\"Canoe\" width=\"120\" style=\"transform:scale(0.8) rotate(-15deg);transform-origin:25% 75%\">";
}, {
    readonly name: "Table image";
    readonly language: "html";
    readonly source: "<table><thead><tr><th>Illustration</th></tr></thead><tbody><tr><td><img src=\"/medias/image/canoe.svg\" alt=\"Canoe\" width=\"120\" style=\"transform:rotate(-15deg);transform-origin:left top;clip-path:inset(4pt 3pt 2pt 1pt)\"></td></tr></tbody></table>";
}, {
    readonly name: "Listing theme";
    readonly language: "html";
    readonly source: "<pre class=\"tp-dark\"><code class=\"language-python\">if ready:\n  print(\"ready\")</code></pre>";
}, {
    readonly name: "Numbered listing theme";
    readonly language: "html";
    readonly source: "<tp-code-editor readonly line-numbers line-number-start=\"20\" language=\"python\" class=\"tp-light\" value=\"if ready:&#10;  print(1)\"></tp-code-editor>";
}];
/** Extracts presentation properties for comparison after conversion. */
export declare function presentationSignature(html: string): {
    referenceProse: string;
    references: {
        href: string | null;
        text: string;
    }[];
    languages: {
        lang: string | null;
        quote: string | null;
        text: string;
    }[];
    markers: string[];
    lists: {
        tag: string;
        parent: string | null;
        items: string[];
    }[];
    images: {
        attributes: {
            [k: string]: string;
        };
        src: string;
        alt: string;
        width: string;
        transform: string;
        origin: string;
        clip: string;
        cell: boolean;
    }[];
    prose: string;
    code: {
        text: string;
        theme: string;
    }[];
};
