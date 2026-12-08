// =====================================================================
// Z-algorithm
// ---------------------------------------------------------------------
// Z-array: Z[i] = length of the longest prefix of s that matches
//                  s[i..], i.e. s[0..Z[i]-1] === s[i..i+Z[i]-1].
//
// Application: substring search in O(n+m).
//   Concatenate pattern + "$" + text. If Z[i] === m, a match was found.
//
// Time:  O(n)
// Space: O(n)
// =====================================================================

function zFunction(s) {
    const n = s.length;
    const z = new Array(n).fill(0);
    let l = 0;
    let r = 0; // [l, r] is the current Z-box.

    for (let i = 1; i < n; i++) {
        // Inside the box, reuse the value already computed.
        if (i < r) {
            z[i] = Math.min(r - i, z[i - l]);
        }
        // Extend the match.
        while (i + z[i] < n && s[z[i]] === s[i + z[i]]) {
            z[i]++;
        }
        // Update the box if the match extends farther to the right.
        if (i + z[i] > r) {
            l = i;
            r = i + z[i];
        }
    }

    return z;
}

function zSearch(text, pattern) {
    const combined = pattern + '$' + text;
    const z = zFunction(combined);
    const matches = [];
    const m = pattern.length;

    for (let i = m + 1; i < combined.length; i++) {
        if (z[i] === m) {
            matches.push(i - m - 1);
        }
    }
    return matches;
}

console.log(zFunction('aabcaab')); // [0, 1, 0, 0, 3, 1, 0]
console.log(zSearch('aabaacaabaa', 'aab')); // [0, 5]

module.exports = { zFunction, zSearch };
