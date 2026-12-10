// =====================================================================
// Exponential Search
// ---------------------------------------------------------------------
// Idea:
//   1. Double the index (1, 2, 4, 8, ...) while arr[i] < target.
//   2. Once past the target, binary search in [i/2, min(i, n-1)].
// Time:  O(log n)
// Space: O(1)
// Requirement: sorted array. Especially useful for unbounded or infinite lists (streams).
// =====================================================================

function binarySearch(arr, target, lo, hi) {
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

function exponentialSearch(arr, target) {
    const n = arr.length;
    if (n === 0) return -1;
    if (arr[0] === target) return 0;

    // 1. Double the boundary while arr[i] < target.
    let i = 1;
    while (i < n && arr[i] < target) i *= 2;

    // 2. Binary search in the window [i/2 .. min(i, n-1)].
    return binarySearch(arr, target, Math.floor(i / 2), Math.min(i, n - 1));
}

console.log(exponentialSearch([2, 3, 4, 10, 40], 10)); // 3

module.exports = exponentialSearch;
