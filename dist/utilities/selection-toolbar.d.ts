/** @module utilities/selection-toolbar */
import "../components/checkbox-list/checkbox-list.js";
import "../components/divider/divider.js";
import { TpDropdown } from "../components/dropdown/dropdown.js";
import "../components/icon-button/icon-button.js";
import "../components/icon/icon.js";
import "../components/toolbar/toolbar.js";
export declare function selectionPosition(host: HTMLElement): "top" | "left" | "right" | "down";
export declare function selectedNames(names: readonly string[], value: string): string[];
export declare function commandButton(name: string, label: string, action: () => void): import("../components/icon-button/icon-button.js").TpIconButton;
/** Keep the decorative icon and its text together in the checkbox label's second column. */
export declare function componentChoices(choices: readonly {
    name: string;
    label: string;
}[], library?: string): HTMLUListElement;
/** Checkbox menu shared by toolbars with independently visible controls. */
export declare class SelectionMenu {
    protected readonly names: readonly string[];
    readonly menu: TpDropdown;
    private readonly all;
    private readonly choices;
    readonly trigger: HTMLElement;
    private available;
    constructor(host: HTMLElement, label: string, names: readonly string[], choices: readonly {
        name: string;
        label: string;
    }[], toggle: () => void, select: (value: string) => void, library?: string);
    private syncTrigger;
    toggle(): void;
    syncSelection(value: string, available?: readonly string[]): string[];
}
/** Keep mounted commands and their state across changes. */
export declare class SelectionToolbar extends SelectionMenu {
    private readonly bar;
    private readonly buttons;
    constructor(host: HTMLElement, label: string, names: readonly string[], choices: readonly {
        name: string;
        label: string;
    }[], toggle: () => void, select: (value: string) => void);
    update(value: string, position: string, create: (name: string) => HTMLElement, keepMounted?: readonly string[], available?: readonly string[]): void;
}
