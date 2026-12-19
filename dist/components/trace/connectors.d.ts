/** Creates the visualizer's connectors between references and displayed objects. */
export function createConnectors(host: any, prefix: any): {
    scheduleArrows: (clear?: boolean) => void;
    destroy(): void;
};
