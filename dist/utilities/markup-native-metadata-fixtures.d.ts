/**
 * @module utilities/testing/markup-native-metadata-fixtures
 * @summary Metadata and heading examples for native markup output checks.
 */
/** Document metadata examples used to check native serialization. */
export declare const nativeMetadataCases: readonly [...{
    name: string;
    html: string;
    selector: string;
    text: string;
}[], {
    readonly name: "paragraph";
    readonly html: "<p id=\"Part_A\" class=\"note\" lang=\"fr\" data-kind=\"example\" hidden>Texte</p>";
    readonly selector: "p#Part_A.note[lang=\"fr\"][data-kind=\"example\"][hidden]";
    readonly text: "Texte";
}, {
    readonly name: "quote";
    readonly html: "<blockquote lang=\"fr\" cite=\"https://example.org\"><p>Texte <strong>cité</strong>.</p></blockquote>";
    readonly selector: "blockquote[lang=\"fr\"][cite=\"https://example.org\"] strong";
    readonly text: "cité";
}, {
    readonly name: "language";
    readonly html: "<p lang=\"fr\">Bonjour <span lang=\"en\"><strong>world</strong></span>.</p>";
    readonly selector: "p[lang=\"fr\"] span[lang=\"en\"] strong";
    readonly text: "world";
}, {
    readonly name: "quotation";
    readonly html: "<p><span lang=\"fr\" data-tp-quotation=\"outer\">« Une citation. »</span></p>";
    readonly selector: "span[lang=\"fr\"][data-tp-quotation=\"outer\"]";
    readonly text: "« Une citation. »";
}, {
    readonly name: "anchor";
    readonly html: "<p id=\"Part_A\">Texte</p><p><a href=\"#Part_A\">Lien</a></p>";
    readonly selector: "[id=\"Part_A\"]";
    readonly text: null;
}, {
    readonly name: "separator";
    readonly html: "<hr>";
    readonly selector: "hr";
    readonly text: null;
}];
