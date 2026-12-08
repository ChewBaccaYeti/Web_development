// =====================================================================
// Quick Sort
// ---------------------------------------------------------------------
// Idea (divide and conquer):
//   1. Choose a pivot.
//   2. Partition: values < pivot go left; values >= pivot go right.
//   3. Recursively sort both parts.
// Time:  O(n log n) average, O(n²) worst (poor pivot)
// Space: O(log n) average for the recursion stack
// Stable: no
// In-place: yes (Lomuto partition below).
// Tip: choose a random pivot or the median of three to avoid O(n²)
//      on sorted data.
// =====================================================================

function quickSort(arr, lo = 0, hi = arr.length - 1) {
    if (lo < hi) {
        // p is the pivot's final position after partitioning.
        const p = partition(arr, lo, hi);

        // Recursively sort the left and right parts (excluding the pivot).
        quickSort(arr, lo, p - 1);
        quickSort(arr, p + 1, hi);
    }
    return arr;
}

/**
 * Lomuto partition scheme.
 * Place arr[hi] (the pivot) in the correct position and return its index.
 */
function partition(arr, lo, hi) {
    const pivot = arr[hi];
    let i = lo - 1; // Boundary for values smaller than the pivot.

    for (let j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    // Place the pivot in its final position.
    [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
    return i + 1;
}

console.log(quickSort([10, 7, 8, 9, 1, 5])); // [1, 5, 7, 8, 9, 10]

module.exports = { quickSort, partition };
