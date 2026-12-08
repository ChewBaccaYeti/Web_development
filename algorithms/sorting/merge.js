// =====================================================================
// Merge Sort
// ---------------------------------------------------------------------
// Idea (divide and conquer):
//   1. Recursively split the array until each part has length 1.
//   2. Merge two sorted arrays into one sorted array.
// Time:  O(n log n) in all cases
// Space: O(n) (auxiliary array)
// Stable: yes
// In-place: no
// Suitable for large datasets, linked lists, and external sorting.
// =====================================================================

function mergeSort(arr) {
    // Base case: an array with 0 or 1 elements is already sorted.
    if (arr.length <= 1) return arr;

    // Split in half.
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

/**
 * Merge two sorted arrays into one sorted array.
 * Time complexity is O(n + m), a linear pass through both arrays.
 */
function merge(left, right) {
    const result = [];
    let i = 0;
    let j = 0;

    // Use two pointers and take the smaller value.
    while (i < left.length && j < right.length) {
        // <= preserves stability: ties take the value from the left array.
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    // Append the remainder; one array is already exhausted.
    // concat returns a new array; spread would also work.
    return result.concat(left.slice(i)).concat(right.slice(j));
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10])); // [3, 9, 10, 27, 38, 43, 82]

module.exports = { mergeSort, merge };
