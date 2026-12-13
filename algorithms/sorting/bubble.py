"""
=====================================================================
Bubble Sort
---------------------------------------------------------------------
Idea: compare adjacent values on each pass and swap them when out of order.
      The largest value "bubbles" to the end.
Time:  O(n²) worst/average, O(n) best (with the swapped flag)
Space: O(1)
Stable: yes
In-place: yes
=====================================================================
"""


def bubble_sort(arr: list[int]) -> list[int]:
    n = len(arr)

    # Outer loop: n-1 passes.
    for i in range(n - 1):
        # If a pass makes no swaps, the array is already sorted.
        swapped = False

        # Stop at n-1-i because the last i values are already in place.
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                # Pythonic swap using tuple unpacking.
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True

        # Early exit for nearly sorted data.
        if not swapped:
            break

    return arr


# --- Example ---
if __name__ == "__main__":
    print(bubble_sort([5, 2, 9, 1, 5, 6]))  # [1, 2, 5, 5, 6, 9]
    print(bubble_sort([]))  # []
    print(bubble_sort([1]))  # [1]
    print(bubble_sort([3, 3, 3]))  # [3, 3, 3]
