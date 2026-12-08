// =====================================================================
// Fast Power (binary exponentiation)
// ---------------------------------------------------------------------
// Idea: compute a^b using the binary representation of b.
//   a^13 = a^(1101 in binary) = a^8 * a^4 * a^1
//   Square the base and multiply for each set bit.
// Time:  O(log b)
// Space: O(1) iterative
// =====================================================================

function fastPow(base, exp) {
    if (exp < 0) return 1 / fastPow(base, -exp);

    let result = 1;
    while (exp > 0) {
        // Multiply when the least significant bit is 1.
        if (exp & 1) result *= base;
        // Square the base.
        base *= base;
        // Shift to the next bit.
        exp = Math.floor(exp / 2);
    }
    return result;
}

// Modular exponentiation — used in cryptography.
function fastPowMod(base, exp, mod) {
    if (mod === 1) return 0;
    let result = 1;
    base = base % mod;
    while (exp > 0) {
        if (exp & 1) result = (result * base) % mod;
        exp = Math.floor(exp / 2);
        base = (base * base) % mod;
    }
    return result;
}

console.log(fastPow(2, 10)); // 1024
console.log(fastPowMod(2, 10, 1000)); // 24

module.exports = { fastPow, fastPowMod };
