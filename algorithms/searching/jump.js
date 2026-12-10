// =====================================================================
// Jump Search
// ---------------------------------------------------------------------
// Idea: jump by blocks of √n until the target is passed.
//       Then search linearly within the last block.
// Time:  O(√n) — √n is the optimal jump size
// Space: O(1)
// Requirement: sorted array.
// Application: when comparisons are more expensive than jumps (rare in practice).
// =====================================================================

function jumpSearch(arr, target) {
    const n = arr.length;
    if (n === 0) return -1;

    const step = Math.floor(Math.sqrt(n));
    let prev = 0;
    let curr = step;

    // Jump while the end of the block is less than target.
    while (curr < n && arr[curr - 1] < target) {
        prev = curr;
        curr += step;
    }

    // Search linearly in the block [prev, min(curr, n)).
    for (let i = prev; i < Math.min(curr, n); i++) {
        if (arr[i] === target) return i;
    }

    return -1;
}

console.log(jumpSearch([0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55], 13)); // 7

module.exports = jumpSearch;
