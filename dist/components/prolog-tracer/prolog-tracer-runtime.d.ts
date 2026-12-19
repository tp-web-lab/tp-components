/** Connects the tracer host and source reader to the execution recorder and playback controls. */
export function createTraceRuntime(host: any, readSource: any): {
    loadAttributes: () => Promise<void>;
    updateFilename: () => void;
    toggleSource: () => void;
    record: () => void;
    stop: () => void;
    saveAs: () => Promise<void>;
    getCode: () => string;
    goTo: (index: any) => void;
    firstStep: () => void;
    previousStep: () => void;
    nextStep: () => void;
    lastStep: () => void;
    loadTrace: () => any;
    toggleJson: () => void;
    destroy(): void;
};
