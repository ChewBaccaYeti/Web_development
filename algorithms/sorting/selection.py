"""
=====================================================================
Selection Sort
---------------------------------------------------------------------
Idea: find the minimum in the remaining range and place it at the beginning.
      The sorted boundary moves from left to right.
Time:  O(n²) in all cases
Space: O(1)
Stable: no
In-place: yes
=====================================================================
"""


def selection_sort(arr: list[int]) -> list[int]:
    n = len(arr)

    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j

        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]

    return arr


if __name__ == "__main__":
    print(selection_sort([64, 25, 12, 22, 11]))  # [11, 12, 22, 25, 64]
