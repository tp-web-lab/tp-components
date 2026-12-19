/** Connects the tracer host and source reader to the execution recorder and playback controls. */
export function createTraceRuntime(host: any, readSource: any, options: any): {
    updateFilename: (name: any) => void;
    toggleSource: () => void;
    record: () => void;
    saveAs: () => Promise<void>;
    stop: () => void;
    getCode: () => string;
    goTo: (index: any) => void;
    firstStep: () => void;
    previousStep: () => void;
    nextStep: () => void;
    lastStep: () => void;
    stepOver: () => void;
    stepOut: () => void;
    startQuery: () => void;
    loadTrace: () => any;
    toggleJson: () => void;
    loadAttributes: () => Promise<void>;
    readonly snapshots: any[];
    readonly position: number;
    destroy(): void;
};
