// =====================================================================
// Bubble Sort
// ---------------------------------------------------------------------
// Idea: compare adjacent values on each pass and swap them when out of order.
//       After pass i, the i largest values have "bubbled" to the array's end.
// Time:  O(n²) worst/average, O(n) best (already sorted, with the swapped flag)
// Space: O(1)
// Stable: yes
// In-place: yes
// =====================================================================

/**
 * @param {number[]} arr - input array
 * @returns {number[]} - the same array, sorted in ascending order
 */
function bubbleSort(arr) {
    const n = arr.length;

    // Outer loop: n-1 passes are enough.
    for (let i = 0; i < n - 1; i++) {
        // If a pass makes no swaps, the array is already sorted.
        let swapped = false;

        // Stop at n-1-i because the last i values are already in place;
        // each pass moves the largest remaining value to the end.
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                // Destructuring is an idiomatic JavaScript swap without a temporary variable.
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }

        // Early exit for nearly sorted data.
        if (!swapped) break;
    }

    return arr;
}

// --- Example ---
console.log(bubbleSort([5, 2, 9, 1, 5, 6])); // [1, 2, 5, 5, 6, 9]
console.log(bubbleSort([])); // []
console.log(bubbleSort([1])); // [1]
console.log(bubbleSort([3, 3, 3])); // [3, 3, 3]

module.exports = bubbleSort;
