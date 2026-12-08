// =====================================================================
// Radix Sort (LSD)
// ---------------------------------------------------------------------
// Idea: sort by digits from least significant to most significant (LSD).
//       Apply a stable sort for the current digit at each step (usually counting sort).
// Time:  O(d · (n + k)), d = number of digits, k = base (10 here)
// Space: O(n + k)
// Stable: yes
// In-place: no
// Requirement: non-negative integers. Negative values need a modification.
// =====================================================================

function radixSort(arr) {
    if (arr.length === 0) return arr;

    const max = Math.max(...arr);
    // exp is the current digit place: 1 (ones), 10 (tens), 100, ...
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        countingByDigit(arr, exp);
    }

    return arr;
}

/**
 * Counting sort by a specific digit place exp.
 * Extract the digit with (num / exp) % 10.
 */
function countingByDigit(arr, exp) {
    const n = arr.length;
    const output = new Array(n);
    const count = new Array(10).fill(0); // Decimal base.

    // Count digits at place exp.
    for (let i = 0; i < n; i++) {
        const digit = Math.floor(arr[i] / exp) % 10;
        count[digit]++;
    }

    // Calculate prefix sums.
    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }

    // Rebuild from the end; stability is critical.
    for (let i = n - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10;
        count[digit]--;
        output[count[digit]] = arr[i];
    }

    // Copy values back into arr.
    for (let i = 0; i < n; i++) arr[i] = output[i];
}

console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66])); // [2, 24, 45, 66, 75, 90, 170, 802]

module.exports = radixSort;
