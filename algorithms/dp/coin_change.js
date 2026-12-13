// =====================================================================
// Coin Change
// ---------------------------------------------------------------------
// Given coin denominations coins and a target amount.
// Find the MINIMUM number of coins that sum to amount.
// Assume an unlimited supply of each denomination (unbounded).
//
// dp[a] = minimum number of coins for amount a
//   dp[a] = min(dp[a - c] + 1) for each coin c, if a >= c
//   dp[0] = 0; all other values = Infinity (unreachable)
//
// Time:  O(amount * len(coins))
// Space: O(amount)
//
// Greedy does NOT work for arbitrary denominations!
// Example: coins=[1,3,4], amount=6 → greedy returns 3 (4+1+1), optimum is 2 (3+3).
// =====================================================================

function coinChange(coins, amount) {
    // Initialize with an unreachable value (amount + 1 is larger than any valid answer).
    const dp = new Array(amount + 1).fill(amount + 1);
    dp[0] = 0;

    for (let a = 1; a <= amount; a++) {
        for (const c of coins) {
            if (c <= a) {
                dp[a] = Math.min(dp[a], dp[a - c] + 1);
            }
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}

// Variation: count the number of combinations that make the amount.
function coinChangeWays(coins, amount) {
    const dp = new Array(amount + 1).fill(0);
    dp[0] = 1;

    // Order matters! The outer loop over coins counts combinations, not permutations.
    for (const c of coins) {
        for (let a = c; a <= amount; a++) {
            dp[a] += dp[a - c];
        }
    }

    return dp[amount];
}

console.log(coinChange([1, 2, 5], 11)); // 3 (5+5+1)
console.log(coinChange([2], 3)); // -1
console.log(coinChangeWays([1, 2, 5], 5)); // 4

module.exports = { coinChange, coinChangeWays };
