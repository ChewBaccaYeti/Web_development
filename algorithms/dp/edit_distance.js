// =====================================================================
// Edit Distance / Levenshtein Distance
// ---------------------------------------------------------------------
// Minimum number of insertions, deletions, and replacements needed
// to transform one string into another.
//
// dp[i][j] = distance between A[:i] and B[:j]
//   A[i-1] === B[j-1] → dp[i-1][j-1] (no operation)
//   otherwise:        1 + min(dp[i-1][j],    // delete A[i-1]
//                             dp[i][j-1],    // insert B[j-1]
//                             dp[i-1][j-1])  // replace
//
// Time:  O(n * m)
// Space: O(n * m) → O(min(n, m))
//
// Applications: spell checking, fuzzy matching, bioinformatics, and diff tools.
// =====================================================================

function editDistance(a, b) {
    const n = a.length;
    const m = b.length;

    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));

    // Base cases.
    for (let i = 0; i <= n; i++) dp[i][0] = i; // Delete i characters.
    for (let j = 0; j <= m; j++) dp[0][j] = j; // Insert j characters.

    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
            if (a[i - 1] === b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] =
                    1 +
                    Math.min(
                        dp[i - 1][j], // delete
                        dp[i][j - 1], // insert
                        dp[i - 1][j - 1], // replace
                    );
            }
        }
    }

    return dp[n][m];
}

console.log(editDistance('kitten', 'sitting')); // 3
console.log(editDistance('horse', 'ros')); // 3
console.log(editDistance('', 'abc')); // 3

module.exports = editDistance;
