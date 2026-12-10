"""
=====================================================================
Merge Sort
---------------------------------------------------------------------
Idea (divide and conquer):
  1. Recursively split the array in half.
  2. Merge two sorted arrays into one.
Time:  O(n log n) in all cases
Space: O(n)
Stable: yes
In-place: no
=====================================================================
"""


def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)


def merge(left: list[int], right: list[int]) -> list[int]:
    """Merge two sorted lists. O(n + m)."""
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        # <= preserves stability.
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    # Append the remaining values.
    result.extend(left[i:])
    result.extend(right[j:])
    return result


if __name__ == "__main__":
    print(merge_sort([38, 27, 43, 3, 9, 82, 10]))  # [3, 9, 10, 27, 38, 43, 82]
