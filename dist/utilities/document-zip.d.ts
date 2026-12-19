/**
 * @module utilities/document-zip
 * @summary ZIP32 writer for UTF-8 document paths and binary resources.
 */
/** Assemble local file records, central directory and end record (PKWARE APPNOTE §4.3). */
export declare function documentZip(files: Map<string, Uint8Array<ArrayBuffer>>): Promise<Blob>;
