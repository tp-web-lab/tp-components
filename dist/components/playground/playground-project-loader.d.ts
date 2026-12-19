/**
 * @module components/playground/playground-project-loader
 * @summary Shared project loading helpers for playground components.
 */
import { z } from "zod";
import type { TpFile } from "../filesystem/filesystem.types.js";
declare const PlaygroundProjectSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    entry: z.ZodOptional<z.ZodString>;
    test: z.ZodOptional<z.ZodString>;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        content: z.ZodString;
        language: z.ZodOptional<z.ZodString>;
        readonly: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$loose>;
declare const PlaygroundProjectMetadataSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    entry: z.ZodOptional<z.ZodString>;
    test: z.ZodOptional<z.ZodString>;
}, z.core.$loose>;
/** Validated JSON representation of a playground project. */
export type TpPlaygroundProjectData = z.infer<typeof PlaygroundProjectSchema>;
/** Validated metadata read from a playground repository's project.json. */
export type TpPlaygroundProjectMetadata = z.infer<typeof PlaygroundProjectMetadataSchema>;
/** Project metadata and source files loaded from a repository. */
export interface TpPlaygroundRepositoryData {
    /** Settings parsed from the repository's project.json. */
    metadata: TpPlaygroundProjectMetadata;
    /** Files loaded from the repository manifest. */
    files: TpFile[];
}
/** Validates an inline or fetched project against the playground project schema. */
export declare function parsePlaygroundProjectJson(value: unknown): TpPlaygroundProjectData;
/** Validates a repository's project metadata and returns the parsed fields. */
export declare function parsePlaygroundProjectMetadata(value: unknown): TpPlaygroundProjectMetadata;
/** Fetches a project JSON document and validates its contents. */
export declare function loadPlaygroundProjectJson(url: string): Promise<TpPlaygroundProjectData>;
/** Reads the host's embedded project script, returning null when no script is present. */
export declare function readInlinePlaygroundProjectJson(host: ParentNode): TpPlaygroundProjectData | null;
/** Loads project metadata, the file manifest and the files listed by the repository. */
export declare function loadPlaygroundRepository(baseUrl: string): Promise<TpPlaygroundRepositoryData>;
export {};
