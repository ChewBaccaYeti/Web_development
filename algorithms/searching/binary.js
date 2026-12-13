// =====================================================================
// Binary Search
// ---------------------------------------------------------------------
// Idea: split the remaining range in half at each step.
//       Compare target with the middle element.
// Time:  O(log n)
// Space: O(1) iterative, O(log n) recursive
// Requirement: the array must be SORTED.
// Pitfall: use mid = lo + ((hi - lo) >> 1) to avoid overflow in languages
//   with fixed-width integers. JavaScript uses float64 numbers, but the habit helps.
// =====================================================================

function binarySearch(arr, target) {
    let lo = 0;
    let hi = arr.length - 1;

    // Use <= because both lo and hi are included in the search range.
    while (lo <= hi) {
        // Avoid overflow in languages with fixed-width integers.
        const mid = lo + Math.floor((hi - lo) / 2);

        if (arr[mid] === target) return mid;
        if (arr[mid] < target) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }

    return -1;
}

// Recursive version — for learning.
function binarySearchRecursive(arr, target, lo = 0, hi = arr.length - 1) {
    if (lo > hi) return -1;

    const mid = lo + Math.floor((hi - lo) / 2);
    if (arr[mid] === target) return mid;

    return arr[mid] < target
        ? binarySearchRecursive(arr, target, mid + 1, hi)
        : binarySearchRecursive(arr, target, lo, mid - 1);
}

console.log(binarySearch([1, 3, 5, 7, 9, 11], 7)); // 3
console.log(binarySearch([1, 3, 5, 7, 9, 11], 4)); // -1

module.exports = { binarySearch, binarySearchRecursive };
