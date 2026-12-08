// =====================================================================
// Linear Search
// ---------------------------------------------------------------------
// Idea: scan the array from the beginning and compare each value with target.
// Time:  O(n) worst/avg, O(1) best
// Space: O(1)
// Requirement: any array (it does not need to be sorted).
// =====================================================================

/**
 * @returns the index of target, or -1
 */
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

console.log(linearSearch([10, 20, 30, 40], 30)); // 2
console.log(linearSearch([10, 20, 30, 40], 99)); // -1

module.exports = linearSearch;
