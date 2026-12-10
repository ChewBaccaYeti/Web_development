"""
=====================================================================
LIS / Longest Increasing Subsequence
---------------------------------------------------------------------
Versions: O(n²) DP and O(n log n) patience sorting + binary search.
=====================================================================
"""

from bisect import bisect_left


def lis_quadratic(arr: list[int]) -> int:
    n = len(arr)
    if n == 0:
        return 0

    dp = [1] * n
    for i in range(1, n):
        for j in range(i):
            if arr[j] < arr[i]:
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)


def lis_fast(arr: list[int]) -> int:
    """O(n log n) — bisect_left replaces a manual binary search."""
    tails = []
    for x in arr:
        idx = bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)


if __name__ == "__main__":
    print(lis_quadratic([10, 9, 2, 5, 3, 7, 101, 18]))  # 4
    print(lis_fast([10, 9, 2, 5, 3, 7, 101, 18]))  # 4
