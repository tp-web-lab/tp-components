/**
 * @module utilities/components/deferred-visibility
 * @summary Visibility-aware rendering for components in tabs and offscreen panels.
 */
/** Defers expensive rendering until its panel is exposed and near the viewport. */
export declare class DeferredVisibility {
    private readonly host;
    private readonly resume;
    private observer;
    private revision;
    private intersection;
    private approached;
    /** Associates a host with the callback that resumes deferred rendering. */
    constructor(host: HTMLElement, resume: () => void);
    /** Returns true when rendering has been postponed and arranges to resume it. */
    defer(): boolean;
    /** Cancels pending visibility notifications and disconnects the observers. */
    disconnect(): void;
}
