# compehension
A = [
    [-1, 2, 3],
    [4, -5, 6],
    [7, 8, -9]
]

B = [
    [10, 11, -12],
    [13, -14, 15],
    [-16, 17, 18]
]

result = [
    [sum(a * b for a, b in zip(row, col)) for col in zip(*B)] for row in A
]

print(result)