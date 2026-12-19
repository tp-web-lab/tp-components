/**
 * @module utilities/files/save-file
 * @summary Browser file selection, writing and download fallback.
 */
/** File name and format offered by the browser's save dialog. */
export interface TpSaveFileOptions {
    /** Initial filename offered to the user. */
    suggestedName: string;
    /** Human-readable description of the file format. */
    description: string;
    /** Media type used by the file picker. */
    mimeType: string;
    /** Filename suffix including its leading dot. */
    extension: string;
}
interface TpWritableFileStream {
    write(data: Blob): Promise<void>;
    close(): Promise<void>;
}
interface TpFileSystemFileHandle {
    name: string;
    createWritable(): Promise<TpWritableFileStream>;
}
/** Destination chosen for saving a generated file. */
export interface TpSaveTarget {
    /** Filename including its extension. */
    filename: string;
    /** Writable file handle when the browser provides one. */
    handle?: TpFileSystemFileHandle;
}
/** Prompts for a destination and returns null if the user cancels. */
export declare function chooseSaveTarget(options: TpSaveFileOptions): Promise<TpSaveTarget | null>;
/** Writes the blob to the chosen handle or downloads it using the target filename. */
export declare function saveBlob(blob: Blob, target: TpSaveTarget): Promise<void>;
export {};
