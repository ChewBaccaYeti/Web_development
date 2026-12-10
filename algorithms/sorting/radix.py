"""
=====================================================================
Radix Sort (LSD)
---------------------------------------------------------------------
Idea: sort by digits from least significant to most significant. Use a
      stable sort (counting sort) for each digit.
Time:  O(d · (n + k)), d = number of digits, k = base
Space: O(n + k)
Stable: yes
In-place: no
Requirement: non-negative integers.
=====================================================================
"""


def radix_sort(arr: list[int]) -> list[int]:
    if not arr:
        return arr

    max_num = max(arr)
    exp = 1
    while max_num // exp > 0:
        _counting_by_digit(arr, exp)
        exp *= 10

    return arr


def _counting_by_digit(arr: list[int], exp: int) -> None:
    n = len(arr)
    output = [0] * n
    count = [0] * 10

    for num in arr:
        digit = (num // exp) % 10
        count[digit] += 1

    for i in range(1, 10):
        count[i] += count[i - 1]

    # Iterate from the end to preserve stability.
    for i in range(n - 1, -1, -1):
        digit = (arr[i] // exp) % 10
        count[digit] -= 1
        output[count[digit]] = arr[i]

    for i in range(n):
        arr[i] = output[i]


if __name__ == "__main__":
    print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))
    # [2, 24, 45, 66, 75, 90, 170, 802]
