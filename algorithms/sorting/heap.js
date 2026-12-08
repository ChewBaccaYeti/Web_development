// =====================================================================
// Heap Sort
// ---------------------------------------------------------------------
// Idea:
//   1. Build a max-heap from the array (heapify).
//   2. Swap the root (maximum) with the last item and reduce the heap size.
//   3. Sift the new root down and repeat.
// Time:  O(n log n) in all cases
// Space: O(1)
// Stable: no
// In-place: yes
// A heap is a binary tree stored in an array. For index i:
//   parent  = (i - 1) / 2
//   left    = 2*i + 1
//   right   = 2*i + 2
// =====================================================================

function heapSort(arr) {
    const n = arr.length;

    // 1. Build the max-heap. Start at the middle (the last non-leaf node).
    //    This is O(n), as shown by analysis, despite the loop and siftDown calls.
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        siftDown(arr, n, i);
    }

    // 2. Extract the maximum one at a time.
    for (let end = n - 1; end > 0; end--) {
        // Swap the root (maximum) with the heap's last value.
        [arr[0], arr[end]] = [arr[end], arr[0]];

        // Restore the heap property in the remaining range [0..end-1].
        siftDown(arr, end, 0);
    }

    return arr;
}

/**
 * Sift down to restore the max-heap property in the subtree rooted at i.
 * heapSize is the current visible heap size in the array.
 */
function siftDown(arr, heapSize, i) {
    while (true) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let largest = i;

        if (left < heapSize && arr[left] > arr[largest]) largest = left;
        if (right < heapSize && arr[right] > arr[largest]) largest = right;

        if (largest === i) break; // The heap property is restored.

        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        i = largest;
    }
}

console.log(heapSort([12, 11, 13, 5, 6, 7])); // [5, 6, 7, 11, 12, 13]

module.exports = heapSort;
