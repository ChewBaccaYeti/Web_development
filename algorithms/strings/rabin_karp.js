// =====================================================================
// Rabin-Karp — substring search using hashing
// ---------------------------------------------------------------------
// Idea: compute a hash for pattern and for each text window of length m.
//       Compare hashes; verify characters when hashes match.
// Polynomial rolling hash:
//   hash(s) = s[0]*b^(m-1) + s[1]*b^(m-2) + ... + s[m-1]   mod p
// Update the rolling hash in O(1): remove the leading character and add the next one.
//
// Time:  O(n + m) average, O(n*m) worst (many collisions)
// Space: O(1)
//
// Applications: searching for multiple patterns and plagiarism detection.
// =====================================================================

const BASE = 256; // Alphabet size.
const MOD = 1_000_000_007; // Large prime used to reduce collisions.

function rabinKarp(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    if (m > n) return [];
    if (m === 0) return [0];

    // base^(m-1) % MOD is used to remove the leading character.
    let highPow = 1;
    for (let i = 0; i < m - 1; i++) highPow = (highPow * BASE) % MOD;

    let patternHash = 0;
    let windowHash = 0;
    for (let i = 0; i < m; i++) {
        patternHash = (patternHash * BASE + pattern.charCodeAt(i)) % MOD;
        windowHash = (windowHash * BASE + text.charCodeAt(i)) % MOD;
    }

    const matches = [];

    for (let i = 0; i <= n - m; i++) {
        // Verify character by character when hashes match (to handle collisions).
        if (
            windowHash === patternHash &&
            text.substring(i, i + m) === pattern
        ) {
            matches.push(i);
        }

        // Update the rolling hash: remove text[i], add text[i+m].
        if (i < n - m) {
            windowHash =
                (BASE * (windowHash - text.charCodeAt(i) * highPow) +
                    text.charCodeAt(i + m)) %
                MOD;
            // Prevent the remainder from becoming negative.
            if (windowHash < 0) windowHash += MOD;
        }
    }

    return matches;
}

console.log(rabinKarp('GEEKS FOR GEEKS', 'GEEK')); // [0, 10]
console.log(rabinKarp('AAAAA', 'AA')); // [0, 1, 2, 3]

module.exports = rabinKarp;
