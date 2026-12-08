// =====================================================================
// Selection Sort
// ---------------------------------------------------------------------
// Idea: find the minimum in the unsorted part and place it at the beginning.
//       The "sorted | unsorted" boundary moves from left to right.
// Time:  O(n²) in all cases
// Space: O(1)
// Stable: no (the standard version may reorder equal values)
// In-place: yes
// =====================================================================

function selectionSort(arr) {
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        // Index of the minimum in the remaining range [i..n-1].
        let minIdx = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }

        // Swap only if a smaller value was found (a small optimization).
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        }
    }

    return arr;
}

console.log(selectionSort([64, 25, 12, 22, 11])); // [11, 12, 22, 25, 64]

module.exports = selectionSort;
