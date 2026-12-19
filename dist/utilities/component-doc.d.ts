/**
 * @module utilities/components/component-doc
 * @summary Reads component documentation without loading the component or its viewer.
 */
/** A documented component member. */
export type TpComponentDocItem = {
    name: string;
    type?: string;
    default?: string;
    description?: string;
    detail?: string;
    inherited?: boolean;
    emitted?: boolean;
};
/** Public documentation from a TP component JSON manifest. */
export type TpComponentManifest = {
    /** Markdown for the Initial content tabs in the component usage guide. */
    initialContent?: string;
    description?: string;
    superclass?: string;
    classname?: string;
    userHelp?: {
        interactions?: string;
        commands?: {
            button: string;
            description: string;
            shortcut: string;
        }[];
    };
    tagname: string;
    attributes: TpComponentDocItem[];
    methods?: TpComponentDocItem[];
    events?: TpComponentDocItem[];
    cssproperties?: TpComponentDocItem[];
    examples?: {
        label?: string;
        code: string;
    }[];
};
/** Drops cached manifests, for example after regenerating documentation. */
export declare function clearComponentDocCache(): void;
/** Resolves a component name or tag to its JSON documentation. An explicit URL overrides discovery. */
export declare function getComponentDoc(name: string, apiSrc?: string | URL): Promise<TpComponentManifest>;
/** Filters inherited settings in the same way for documentation and editing. */
export declare function componentAttributes(api: TpComponentManifest): TpComponentDocItem[];
