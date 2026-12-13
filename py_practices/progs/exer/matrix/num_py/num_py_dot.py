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

result = np.dot(A, B)

print(result)

# dot product
a = np.array([5, -2])
b = np.array([3, 4])

result_dot_prod = np.dot(a, b)
result_scalar_mult = np.dot(a, 2) # scalar multiplication

print(result_dot_prod)
print(result_scalar_mult)
