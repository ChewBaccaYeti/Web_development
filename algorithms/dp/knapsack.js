// =====================================================================
// 0/1 Knapsack
// ---------------------------------------------------------------------
// Given n items with weights w[i], values v[i], and capacity W.
// Find the maximum total value that fits in the knapsack.
// 0/1 means each item can be taken zero or one time (items cannot be split).
//
// dp[i][c] = maximum value using the first i items with capacity c
//   - skip item i: dp[i-1][c]
//   - take item i: dp[i-1][c - w[i]] + v[i]   (if w[i] <= c)
//
// Time:  O(n * W)
// Space: O(n * W) → O(W) (1D rolling)
// =====================================================================

function knapsack(weights, values, capacity) {
    const n = weights.length;
    // 1D version saves memory.
    // IMPORTANT: iterate right to left so the current item is not used twice.
    const dp = new Array(capacity + 1).fill(0);

    for (let i = 0; i < n; i++) {
        for (let c = capacity; c >= weights[i]; c--) {
            dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i]);
        }
    }

    return dp[capacity];
}

// 2D version — easier to understand and reconstruct the selected items.
function knapsack2D(weights, values, capacity) {
    const n = weights.length;
    const dp = Array.from({ length: n + 1 }, () =>
        new Array(capacity + 1).fill(0),
    );

    for (let i = 1; i <= n; i++) {
        for (let c = 0; c <= capacity; c++) {
            dp[i][c] = dp[i - 1][c]; // Skip item i.
            if (weights[i - 1] <= c) {
                dp[i][c] = Math.max(
                    dp[i][c],
                    dp[i - 1][c - weights[i - 1]] + values[i - 1],
                );
            }
        }
    }

    // Reconstruct which items were selected.
    const picked = [];
    let c = capacity;
    for (let i = n; i > 0; i--) {
        if (dp[i][c] !== dp[i - 1][c]) {
            picked.push(i - 1);
            c -= weights[i - 1];
        }
    }

    return { maxValue: dp[n][capacity], picked: picked.reverse() };
}

console.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7)); // 9
console.log(knapsack2D([1, 3, 4, 5], [1, 4, 5, 7], 7)); // { maxValue: 9, picked: [1, 2] }

module.exports = { knapsack, knapsack2D };
