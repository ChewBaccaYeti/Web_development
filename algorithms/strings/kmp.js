// =====================================================================
// KMP / Knuth-Morris-Pratt — substring search
// ---------------------------------------------------------------------
// Naive search: O(n*m). KMP: O(n + m).
//
// Idea: on a character mismatch, do NOT restart at the next position.
//       Use the LPS table (Longest Proper Prefix which is Suffix)
//       to skip characters that have already been compared.
//
// LPS[i] = length of the longest proper prefix of pattern[0..i]
//          that is also a suffix.
//
// Time:  O(n + m)
// Space: O(m)
// =====================================================================

/**
 * Build the LPS table for pattern.
 */
function buildLPS(pattern) {
    const m = pattern.length;
    const lps = new Array(m).fill(0);
    let len = 0; // Length of the current matching prefix.
    let i = 1;

    while (i < m) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else if (len !== 0) {
            // Fall back and try a shorter prefix.
            len = lps[len - 1];
        } else {
            lps[i] = 0;
            i++;
        }
    }

    return lps;
}

/**
 * Return all starting indices where pattern occurs in text.
 */
function kmpSearch(text, pattern) {
    if (pattern.length === 0) return [0];

    const lps = buildLPS(pattern);
    const matches = [];
    let i = 0; // Pointer into text.
    let j = 0; // Pointer into pattern.

    while (i < text.length) {
        if (text[i] === pattern[j]) {
            i++;
            j++;
            if (j === pattern.length) {
                matches.push(i - j);
                j = lps[j - 1]; // Continue searching for overlapping matches.
            }
        } else if (j !== 0) {
            j = lps[j - 1]; // Use LPS — the key idea behind KMP.
        } else {
            i++;
        }
    }

    return matches;
}

console.log(buildLPS('ABABAC')); // [0, 0, 1, 2, 3, 0]
console.log(kmpSearch('ABABDABACDABABCABAB', 'ABABC')); // [10]
console.log(kmpSearch('AAAAAA', 'AA')); // [0, 1, 2, 3, 4]

module.exports = { buildLPS, kmpSearch };
