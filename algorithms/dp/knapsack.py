"""
=====================================================================
0/1 Knapsack
---------------------------------------------------------------------
dp[i][c] = max value using the first i items with capacity c
Time:  O(n * W)
Space: O(W) (1D rolling)
=====================================================================
"""


def knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)

    for i in range(len(weights)):
        # Iterate right to left so the same item is not used twice.
        for c in range(capacity, weights[i] - 1, -1):
            dp[c] = max(dp[c], dp[c - weights[i]] + values[i])

    return dp[capacity]


def knapsack_2d(
    weights: list[int], values: list[int], capacity: int
) -> tuple[int, list[int]]:
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for c in range(capacity + 1):
            dp[i][c] = dp[i - 1][c]
            if weights[i - 1] <= c:
                dp[i][c] = max(dp[i][c], dp[i - 1][c - weights[i - 1]] + values[i - 1])

    # Reconstruct the selected items.
    picked, c = [], capacity
    for i in range(n, 0, -1):
        if dp[i][c] != dp[i - 1][c]:
            picked.append(i - 1)
            c -= weights[i - 1]

    return dp[n][capacity], list(reversed(picked))


if __name__ == "__main__":
    print(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))  # 9
    print(knapsack_2d([1, 3, 4, 5], [1, 4, 5, 7], 7))  # (9, [1, 2])
