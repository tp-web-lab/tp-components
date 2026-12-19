/**
 * @module components/slope-simulator/profiles
 */
import type { Terrain } from "./motion.js";
/** A cycling profile with [distance in kilometres, altitude in metres] points. */
export interface TpSlopeProfile {
    /** Identifier used to select this terrain profile. */
    id: string;
    /** Terrain profile label shown to the user. */
    name: string;
    /** Ordered pairs of horizontal position and elevation describing the terrain. */
    points: readonly (readonly [number, number])[];
}
/** Input shared by src, inline JSON and setProfiles(). */
export interface TpSlopeProfiles {
    /** Optional positive base speed for the simulation. */
    "speed-base"?: number;
    /** Terrain profiles available for selection. */
    profiles: readonly TpSlopeProfile[];
}
/** Terrain profile after resolving its identifier, display name and points. */
export interface NormalizedProfile {
    /** Optional positive base speed for the simulation. */
    speedBase?: number;
    /** Source profile corresponding to the normalized terrain. */
    source: TpSlopeProfile;
    /** Identifier used to select this terrain profile. */
    id: string;
    /** Terrain profile label shown to the user. */
    name: string;
    /** Ordered pairs of horizontal position and elevation describing the terrain. */
    points: Terrain;
}
/** Validate the entire document before returning independent normalized profiles. */
export declare function parseProfiles(input: unknown): NormalizedProfile[];
