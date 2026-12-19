/** Reads an exercise without connecting its interactive components. */
export declare function loadExerciseDefinition(url: URL, signal?: AbortSignal): Promise<HTMLDListElement>;
/** Reuses the definition read before publication numbering. */
export declare function preparedExercise(host: Element, url: URL): HTMLDListElement | undefined;
/** Expose only exercise titles to page numbering and reference indexing. */
export declare function prepareExerciseTitles(root: ParentNode, base: string, visible?: boolean): Promise<void>;
/** Finds the exercise title without matching a nested question's title. */
export declare function exerciseTitle(list: Element): Element | undefined;
