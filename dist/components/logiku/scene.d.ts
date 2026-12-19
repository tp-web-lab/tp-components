/**
 * @module components/logiku/scene
 */
interface Tile {
    coord: string;
    row: number;
    col: number;
    room: string;
    object: string;
    icon: string;
    blocked: boolean;
    walls: Map<string, string>;
}
/** Reads the authored scene lists into rooms, characters, objects and clues. */
export declare function readScene(host: HTMLElement): {
    tiles: Tile[];
    width: number;
    requireAllRooms: boolean;
    rooms: string[];
    clues: Map<string, string>;
    extras: string[];
    key: Map<string, string>;
};
export {};
