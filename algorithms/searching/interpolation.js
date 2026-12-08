// =====================================================================
// Interpolation Search
// ---------------------------------------------------------------------
// Idea: like binary search, but estimate the position using linear
//       interpolation between arr[lo] and arr[hi].
//   pos = lo + ((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo])
// Time:  O(log log n) for uniformly distributed values
//        O(n) worst case (poor distribution)
// Space: O(1)
// Requirement: a sorted array of UNIFORMLY distributed values.
// =====================================================================

function interpolationSearch(arr, target) {
    let lo = 0;
    let hi = arr.length - 1;

    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
        // Avoid division by zero when all values are equal.
        if (arr[lo] === arr[hi]) {
            return arr[lo] === target ? lo : -1;
        }

        // Use the interpolation formula to estimate the position.
        const pos =
            lo +
            Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));

        if (arr[pos] === target) return pos;
        if (arr[pos] < target) {
            lo = pos + 1;
        } else {
            hi = pos - 1;
        }
    }

    return -1;
}

console.log(interpolationSearch([10, 20, 30, 40, 50, 60, 70, 80, 90], 70)); // 6

module.exports = interpolationSearch;
