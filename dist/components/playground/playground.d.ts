/**
 * @module components/playground
 * @summary Shared playground base for interactive execution components.
 */
import { type ViewerMode } from "../../utilities/viewer-mode.js";
import "../base/base.js";
import "../button/button.js";
import "../console/console.js";
import "../code-editor/code-editor.js";
import "../drawer/drawer.js";
import "../dropdown/dropdown.js";
import "../filesystem/filesystem.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../iframe/iframe.js";
import "../menu/menu.js";
import "../switcher/switcher.js";
import "../tabs/tabs.js";
import "../toolbar/toolbar.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import type { TpCodeEditor } from "../code-editor/code-editor.js";
import type { TpConsole } from "../console/console.js";
import type { TpDrawer } from "../drawer/drawer.js";
import type { TpFilesystem } from "../filesystem/filesystem.js";
import type { TpFile } from "../filesystem/filesystem.types.js";
import type { TpIframe } from "../iframe/iframe.js";
import type { TpMenu } from "../menu/menu.js";
import type { TpTabs } from "../tabs/tabs.js";
import { type TpExampleProjectMetadata } from "./playground-example-loader.js";
import { type TpPlaygroundProjectData, type TpPlaygroundProjectMetadata } from "./playground-project-loader.js";
import { TpProject } from "./project.js";
export interface TpExecutionDocument {
    html: string;
    cleanup?: () => void;
}
export interface TpPlaygroundSrcLoadDetail<TProject extends TpProject = TpProject> {
    src: string;
    project: TProject;
}
export interface TpPlaygroundRepositoryLoadDetail<TProject extends TpProject = TpProject> {
    repository: string;
    project: TProject;
}
/**
 * @attr {boolean} lite = false - Opens the compact interface when mode is absent.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Selects the presentation mode.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the controls available.
 */
export declare abstract class TpPlayground<TProject extends TpProject = TpProject> extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private isSyncingEditor;
    /** Invalidates source requests when a newer configuration is selected. */
    private configuredProjectRevision;
    /** Last successful disk destination for each logical project file. */
    private readonly fileSaveTargets;
    /** Cancels a pending disk chooser when another is opened or the host disconnects. */
    private fileChooserController;
    private cleanupExecution;
    private viewerIframeResizeObserver;
    private viewerIframeMutationObserver;
    private exampleLoader;
    protected project: TProject;
    protected initialProject: TProject;
    protected filesystemEl: TpFilesystem | null;
    protected editorEl: TpCodeEditor | null;
    protected iframeEl: TpIframe | null;
    protected tabsEl: TpTabs | null;
    protected consoleEl: TpConsole | null;
    protected toolbarStartMenuEl: TpMenu | null;
    protected languageDrawerEl: TpDrawer | null;
    private viewerCodeVisible;
    private viewerOutputVisible;
    private viewerConsoleVisible;
    protected openFiles: string[];
    protected activeFile: string | null;
    /** Controls the viewer presentation independently of its source language. */
    get mode(): ViewerMode;
    set mode(value: ViewerMode);
    static get observedAttributes(): string[];
    /** Keep the source readable while preventing user edits. */
    get readonly(): boolean;
    set readonly(value: boolean);
    get repository(): string;
    set repository(value: string);
    get src(): string;
    set src(value: string);
    protected getLanguageIconName(): string;
    /** Use the compact, single-project viewer interface instead of the IDE interface. */
    protected get viewerMode(): boolean;
    /** Scheme, OCaml and Prolog keep all output in the rendered result. */
    protected get inlineConsoleOutput(): boolean;
    private executionHtml;
    private appendInlineOutput;
    protected getViewerLanguageLabel(): string;
    /** Additional project files displayed as editors below the entry file. */
    protected getViewerAdditionalFilePaths(_project: TProject): readonly string[];
    /** Display the primary and additional viewer files as tabs. */
    protected get usesViewerEditorTabs(): boolean;
    protected getLanguageHelp(): string;
    protected getAdditionalToolbarMenuItems(): string;
    protected getExampleMenuItems(): string;
    protected get supportsTestExecution(): boolean;
    protected get exampleCategory(): string;
    protected get exampleGroup(): string;
    protected getPlaygroundKind(): string;
    protected createProjectFromExample(metadata: TpExampleProjectMetadata, files: readonly TpFile[]): TProject;
    private getExampleLoader;
    protected afterProjectLoaded(): void;
    private syncExamplesMenu;
    /** Loads a bundled example by identifier, clears output and runs it. */
    loadExample(id: string): Promise<void>;
    protected handleAdditionalToolbarAction(_action: string): boolean;
    constructor();
    private readonly handleViewerRunShortcut;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    /** Returns an independent copy of the current project and its files. */
    getProject(): TProject;
    /** Replaces the project, records its reset state and opens its entry file. */
    setProject(project: TProject): void;
    /** Restores the initially loaded project and clears the console. */
    reset(): void;
    /** Executes the current edited project and replaces the output document. */
    run(): Promise<void>;
    /** Runs the current project tests and displays their output or an unsupported-test error. */
    test(): Promise<void>;
    /** Builds an isolated test run from the current edits without changing the project or preview. */
    createTestDocument(testFile: TpFile): Promise<TpExecutionDocument>;
    /** Opens the project file at the given path and selects its editor tab. */
    openFile(path: string): void;
    /** Closes the editor tab for the given path without deleting the project file. */
    closeFile(path: string): void;
    protected abstract createEmptyProject(): TProject;
    protected attributeChangedCallback(name: string, _oldValue: string | null, _newValue: string | null): void;
    protected createNewProject(): TProject;
    protected createClearProject(): TProject;
    protected createInitialProject(): TProject;
    protected createProjectFromData(data: TpPlaygroundProjectData): TProject;
    protected createProjectFromRepository(metadata: TpPlaygroundProjectMetadata, files: readonly TpFile[]): TProject;
    protected normalizeProject(project: TProject): TProject;
    protected loadConfiguredProject(restoreDefault?: boolean): Promise<boolean>;
    protected resolveEntry(project: TProject): string | null;
    protected resolveViewerPrimaryFile(project: TProject): string | null;
    protected abstract buildExecutionDocument(project: TProject): Promise<TpExecutionDocument>;
    protected buildTestDocument(_project: TProject): Promise<TpExecutionDocument>;
    protected syncProjectFromFilesystem(): void;
    protected hasAvailableTestFile(project?: TProject): boolean;
    protected syncToolbar(): void;
    protected syncFilesystemFromProject(): void;
    protected createConsoleBridgeScript(): string;
    protected render(): void;
    private ensureViewerLayout;
    private syncViewerAdditionalEditors;
    private createViewerAdditionalEditor;
    private createViewerButton;
    private updateViewerLayout;
    /** Keeps every visible programming-viewer editor at its intrinsic height. */
    private syncViewerEditorHeights;
    private readonly handleViewerCodeClick;
    private readonly handleViewerOutputClick;
    private readonly handleViewerConsoleClick;
    private readonly handleViewerConsoleEntry;
    private readonly handleViewerConsoleClear;
    private readonly handleEditorToolbarClick;
    /** Fits both viewer and playground output to live content, including subsequent shrinking. */
    private readonly handleViewerIframeLoad;
    private createToolbarIconButton;
    private syncTestButton;
    private bindEvents;
    private unbindEvents;
    private readonly handleRunClick;
    private readonly handleTestClick;
    private readonly handleResetClick;
    private readonly handleFilesystemOpen;
    private readonly handleFilesystemActive;
    private readonly handleFilesystemChange;
    private readonly handleFilesystemRename;
    private readonly handleEditorChange;
    private readonly handleTabsSelect;
    private readonly handleTabsClose;
    private readonly handleToolbarMenuSelect;
    /** Saves the current project in browser storage for this language and refreshes its menu entry. */
    saveInMemory(): void;
    /** Restores this language's saved project from browser storage without running it. */
    loadFromMemory(): void;
    /** Removes this language's saved project while retaining the current project. */
    clearMemory(): void;
    private refreshMemoryMenu;
    /** Replaces the current project with the language's starter project and clears its console. */
    newProject(): void;
    /** Replaces the current project with an empty project and clears its console. */
    clearProject(): void;
    /** Opens a local source chooser and creates a project from the selected file. */
    openSourceFile(): Promise<void>;
    /** Opens a JSON project chooser and replaces the current project with the selected project. */
    importProject(): Promise<void>;
    /** Saves the active source file, reusing its previously chosen destination when available. */
    saveFile(): Promise<void>;
    /** Prompts for a new destination for the active source file. */
    saveFileAs(): Promise<void>;
    /** Saves all files and language settings as a JSON project. */
    exportProject(): Promise<void>;
    /** Opens the language reference drawer for this playground. */
    showLanguageHelp(): void;
    /** Opens a local project chooser; true selects project JSON. */
    openLocalProject(jsonProject: boolean): Promise<void>;
    /** Saves the active file; true requests a new destination. */
    saveActiveFile(saveAs: boolean): Promise<void>;
    /** Downloads the complete project. */
    exportLocalProject(): Promise<void>;
    private syncEditorFromActiveFile;
    private syncTabs;
    private readonly handleWindowMessage;
    private reportError;
    /** Shows or hides the code panel while retaining at least one visible panel. */
    toggleCode(): void;
    /** Shows or hides the output panel while retaining at least one visible panel. */
    toggleOutput(): void;
    /** Shows or hides the console panel. */
    toggleConsole(): void;
    /** Shows or hides the active editor toolbar. */
    toggleEditorToolbar(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-playground": TpPlayground;
    }
}
