import { STACK_TYPES } from "./enums";

import {
    LARGE_DIMENSION_THRESHOLD,
    BULKY_VOLUME_THRESHOLD,
    HEAVY_MASS_THRESHOLD,
} from "./constants";

/**
 * Classifies packages based on their dimensions and mass.
 * * - REJECTED: Package is both bulky and heavy.
 * - SPECIAL: Package is either bulky or heavy (but not both).
 * - STANDARD: Package is neither bulky nor heavy.
 * @param width - Width in cm
 * @param height - Height in cm
 * @param length - Length in cm
 * @param mass - Mass in kg
 * @returns The destination stack: STANDARD, SPECIAL, or REJECTED
 */
export default function sort(
    width: number,
    height: number,
    length: number,
    mass: number,
): STACK_TYPES {
    const volume = width * height * length;
    const hasLargeDimension = [width, height, length].some((dim) => (dim >= LARGE_DIMENSION_THRESHOLD));
    const isBulky = volume >= BULKY_VOLUME_THRESHOLD || hasLargeDimension;

    const isHeavy = mass >= HEAVY_MASS_THRESHOLD;

    if (isBulky && isHeavy) {
        return STACK_TYPES.REJECTED;
    }

    if (isBulky || isHeavy) {
        return STACK_TYPES.SPECIAL;
    }

    return STACK_TYPES.STANDARD;
}