import numpy as np

A = np.array([
    [-1, 2, 3],
    [4, -5, 6],
    [7, 8, -9]
])

B = np.array([
    [10, 11, -12],
    [13, -14, 15],
    [-16, 17, 18]
])

C = np.array([
    [3, 8],
    [4, 9]
])

result = A @ B
result_C = C @ C

print(result)
print(result_C)

