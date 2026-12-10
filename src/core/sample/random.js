const MODULUS = 2147483647;
const MULTIPLIER = 16807;

export function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * MULTIPLIER) % MODULUS;
    return (state - 1) / (MODULUS - 1);
  };
}
