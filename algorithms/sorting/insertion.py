"""
=====================================================================
Insertion Sort
---------------------------------------------------------------------
Idea: like sorting cards in your hand — take an item and insert it into the
      correct position in the sorted left part.
Time:  O(n²) worst/avg, O(n) best
Space: O(1)
Stable: yes
In-place: yes
=====================================================================
"""


def insertion_sort(arr: list[int]) -> list[int]:
    for i in range(1, len(arr)):
        current = arr[i]
        j = i - 1

        # Shift larger values to the right.
        while j >= 0 and arr[j] > current:
            arr[j + 1] = arr[j]
            j -= 1

        arr[j + 1] = current

    return arr


if __name__ == "__main__":
    print(insertion_sort([5, 2, 4, 6, 1, 3]))  # [1, 2, 3, 4, 5, 6]
