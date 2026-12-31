# Smarter Technology Challenge

My solution to a take-home coding challenge: a package-sorting function for a
robotic arm, in TypeScript with a randomized Jest test suite.

## Run it

```bash
npm install
npm test
```

## The problem

Imagine you work in Smarter Technology's robotic automation factory. Your job
is to write a function for one of its robotic arms that sends each package to
the correct stack based on its volume and mass.

A package is:

- **bulky** if its volume (width × height × length) is at least 1,000,000 cm³,
  or any one dimension is at least 150 cm
- **heavy** if its mass is at least 20 kg

Packages go to one of three stacks:

| Stack | Rule |
|-------|------|
| `STANDARD` | neither bulky nor heavy |
| `SPECIAL` | bulky or heavy, but not both |
| `REJECTED` | both bulky and heavy |

The function is `sort(width, height, length, mass)`, with dimensions in
centimeters and mass in kilograms. It returns the name of the stack.

## The solution

- [`sort.ts`](sort.ts): the function. It works out `isBulky` and `isHeavy`
  once and returns the stack from those two flags.
- [`constants.ts`](constants.ts) and [`enums.ts`](enums.ts): the thresholds and
  stack names, so no magic numbers sit in the logic.
- [`sort.test.ts`](sort.test.ts): generates 100 random packages for each case
  (standard, high volume, one long side, heavy, rejected) and checks every one
  lands in the right stack.
- [`payloadGenerators.ts`](payloadGenerators.ts): builds those random packages
  inside each rule's limits.
