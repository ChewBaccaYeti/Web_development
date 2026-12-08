// =====================================================================
// LIS / Longest Increasing Subsequence
// ---------------------------------------------------------------------
// Find the length of the longest strictly increasing subsequence.
//
// Two versions:
//   1. DP O(n²): dp[i] = LIS ending at i
//   2. Patience sorting + binary search O(n log n) — the fastest
//
// Applications: scheduling problems and time-series processing.
// =====================================================================

// O(n²) — simple and easy to understand.
function lisQuadratic(arr) {
    const n = arr.length;
    if (n === 0) return 0;

    const dp = new Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (arr[j] < arr[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }

    return Math.max(...dp);
}

// O(n log n) — patience sorting:
// tails[i] = the smallest possible tail of an LIS of length i+1
function lisFast(arr) {
    const tails = [];

    for (const x of arr) {
        // Binary search: first position where tails[j] >= x.
        let lo = 0;
        let hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] < x) lo = mid + 1;
            else hi = mid;
        }

        // Extend tails if x is larger than all values; otherwise replace a value.
        if (lo === tails.length) tails.push(x);
        else tails[lo] = x;
    }

    return tails.length;
}

console.log(lisQuadratic([10, 9, 2, 5, 3, 7, 101, 18])); // 4 ([2,3,7,101])
console.log(lisFast([10, 9, 2, 5, 3, 7, 101, 18])); // 4

module.exports = { lisQuadratic, lisFast };
