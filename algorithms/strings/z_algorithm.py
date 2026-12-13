"""
=====================================================================
Z-algorithm
---------------------------------------------------------------------
Z[i] = length of the longest prefix of s matching s[i..].
Substring search by concatenating pattern + "$" + text in O(n+m).
=====================================================================
"""


def z_function(s: str) -> list[int]:
    n = len(s)
    z = [0] * n
    left = right = 0

    for i in range(1, n):
        if i < right:
            z[i] = min(right - i, z[i - left])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > right:
            left, right = i, i + z[i]

    return z


def z_search(text: str, pattern: str) -> list[int]:
    combined = pattern + "$" + text
    z = z_function(combined)
    m = len(pattern)
    return [i - m - 1 for i in range(m + 1, len(combined)) if z[i] == m]


if __name__ == "__main__":
    print(z_function("aabcaab"))  # [0, 1, 0, 0, 3, 1, 0]
    print(z_search("aabaacaabaa", "aab"))  # [0, 5]
