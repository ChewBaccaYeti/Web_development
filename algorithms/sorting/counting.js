// =====================================================================
// Counting Sort
// ---------------------------------------------------------------------
// Idea: count occurrences of each value, then rebuild the sorted array.
// Time:  O(n + k), where k is the value range (max - min + 1)
// Space: O(k)
// Stable: yes (when implemented correctly with prefix sums)
// In-place: no
// Requirement: integers in a limited range. Does not work with decimals.
// =====================================================================

function countingSort(arr) {
    if (arr.length === 0) return arr;

    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const range = max - min + 1;

    // 1. Count frequencies.
    const count = new Array(range).fill(0);
    for (const num of arr) {
        count[num - min]++;
    }

    // 2. Prefix sums provide stability.
    //    count[i] = end index of the block for value (i + min).
    for (let i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }

    // 3. Rebuild from the end to preserve the order of equal values.
    const output = new Array(arr.length);
    for (let i = arr.length - 1; i >= 0; i--) {
        const num = arr[i];
        count[num - min]--;
        output[count[num - min]] = num;
    }

    return output;
}

console.log(countingSort([4, 2, 2, 8, 3, 3, 1])); // [1, 2, 2, 3, 3, 4, 8]

module.exports = countingSort;
