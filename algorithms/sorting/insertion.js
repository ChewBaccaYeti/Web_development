// =====================================================================
// Insertion Sort
// ---------------------------------------------------------------------
// Idea: like sorting cards in your hand — take the next item and insert it
//       into the correct position in the sorted left part of the array.
// Time:  O(n²) worst/average, O(n) best (nearly sorted)
// Space: O(1)
// Stable: yes
// In-place: yes
// Note: efficient for small or nearly sorted arrays; often used as a
//       subroutine in TimSort.
// =====================================================================

function insertionSort(arr) {
    const n = arr.length;

    // Start at i=1; treat arr[0] as already "sorted."
    for (let i = 1; i < n; i++) {
        const current = arr[i]; // The value to insert.
        let j = i - 1;

        // Shift larger values right until the position for current is found.
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = current;
    }

    return arr;
}

console.log(insertionSort([5, 2, 4, 6, 1, 3])); // [1, 2, 3, 4, 5, 6]

module.exports = insertionSort;
