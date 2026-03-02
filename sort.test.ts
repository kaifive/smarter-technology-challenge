import sort from "./sort";

import { STACK_TYPES } from "./enums";
import { 
    generateStandardPackage,
    generateHighVolumePackage,
    generateLargeDimensionPackage,
    generateHeavyPackage,
    generateRejectedPackage,
} from "./payloadGenerators";

const RANDOM_TEST_COUNT = 100;

describe('Sort function classification via random payloads', () => {

    describe('STANDARD Stacks', () => {
        const standardPayloads = Array.from({ length: RANDOM_TEST_COUNT }, generateStandardPackage);

        test.each(standardPayloads)(
            'should classify as STANDARD: { w: $width, h: $height, l: $length, m: $mass }',
            ({ width, height, length, mass }) => {
                expect(sort(width, height, length, mass)).toBe(STACK_TYPES.STANDARD);
            }
        );
    });

    describe('SPECIAL Stacks (Bulky or Heavy)', () => {
        // Test High Volume
        const volumePayloads = Array.from({ length: RANDOM_TEST_COUNT }, generateHighVolumePackage);
        test.each(volumePayloads)(
            'should classify as SPECIAL (High Volume): { w: $width, h: $height, l: $length, m: $mass }',
            ({ width, height, length, mass }) => {
                expect(sort(width, height, length, mass)).toBe(STACK_TYPES.SPECIAL);
            }
        );

        // Test Large Dimensions
        const dimPayloads = [
            generateLargeDimensionPackage('width'),
            generateLargeDimensionPackage('height'),
            generateLargeDimensionPackage('length')
        ];
        test.each(dimPayloads)(
            'should classify as SPECIAL (Large Dimension): { w: $width, h: $height, l: $length, m: $mass }',
            ({ width, height, length, mass }) => {
                expect(sort(width, height, length, mass)).toBe(STACK_TYPES.SPECIAL);
            }
        );

        // Test Heavy Mass
        const heavyPayloads = Array.from({ length: RANDOM_TEST_COUNT }, generateHeavyPackage);
        test.each(heavyPayloads)(
            'should classify as SPECIAL (Heavy Mass): { w: $width, h: $height, l: $length, m: $mass }',
            ({ width, height, length, mass }) => {
                expect(sort(width, height, length, mass)).toBe(STACK_TYPES.SPECIAL);
            }
        );
    });

    describe('REJECTED Stacks (Both Bulky and Heavy)', () => {
        const rejectedPayloads = Array.from({ length: RANDOM_TEST_COUNT }, () => generateRejectedPackage());

        test.each(rejectedPayloads)(
            'should classify as REJECTED: { w: $width, h: $height, l: $length, m: $mass }',
            ({ width, height, length, mass }) => {
                expect(sort(width, height, length, mass)).toBe(STACK_TYPES.REJECTED);
            }
        );
    });
});