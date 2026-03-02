
import { STACK_TYPES } from "./enums";

import {
    LARGE_DIMENSION_THRESHOLD,
    BULKY_VOLUME_THRESHOLD,
    HEAVY_MASS_THRESHOLD,
} from "./constants";

function getRandomNumberBetween(min: number, max: number) {
    return Math.round(Math.random() * (max - min) + min * 100) / 100;
}

function generateStandardPackage() {
    const width = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const height = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const mass = getRandomNumberBetween(1, HEAVY_MASS_THRESHOLD - 1);

    const maxLength = Math.floor(BULKY_VOLUME_THRESHOLD / (width * height));
    const canUseMaxLength = LARGE_DIMENSION_THRESHOLD > maxLength; // Ensure we don't accidentally create a bulky package
    const length = getRandomNumberBetween(1, canUseMaxLength ? maxLength - 1 : 1);

    return { width, height, length, mass };
}

function generateHighVolumePackage() {
    const width = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const height = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const mass = getRandomNumberBetween(1, HEAVY_MASS_THRESHOLD - 1);

    const minLength = Math.ceil(BULKY_VOLUME_THRESHOLD / (width * height));
    const length = getRandomNumberBetween(minLength, minLength + 100);

    return { width, height, length, mass };
}

function generateLargeDimensionPackage(dimension: 'width' | 'height' | 'length') {
    const width = dimension === 'width' ? getRandomNumberBetween(LARGE_DIMENSION_THRESHOLD, LARGE_DIMENSION_THRESHOLD + 100) : getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const height = dimension === 'height' ? getRandomNumberBetween(LARGE_DIMENSION_THRESHOLD, LARGE_DIMENSION_THRESHOLD + 100) : getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const length = dimension === 'length' ? getRandomNumberBetween(LARGE_DIMENSION_THRESHOLD, LARGE_DIMENSION_THRESHOLD + 100) : getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const mass = getRandomNumberBetween(1, HEAVY_MASS_THRESHOLD - 1);

    return { width, height, length, mass };
}

function generateHeavyPackage() {
    const width = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const height = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const length = getRandomNumberBetween(1, LARGE_DIMENSION_THRESHOLD - 1);
    const mass = getRandomNumberBetween(HEAVY_MASS_THRESHOLD, HEAVY_MASS_THRESHOLD + 100);

    return { width, height, length, mass };
}

function generateRejectedPackage() {
    const largeDimensions = generateLargeDimensionPackage('width');
    const heavyMass = generateHeavyPackage();

    return {
        width: largeDimensions.width,
        height: largeDimensions.height,
        length: largeDimensions.length,
        mass: heavyMass.mass,
    };
}

export {
    generateStandardPackage,
    generateHighVolumePackage,
    generateLargeDimensionPackage,
    generateHeavyPackage,
    generateRejectedPackage,
};
