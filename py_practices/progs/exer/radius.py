import math

# Radius of the circle
circleRadius = float(input("Enter the radius of circle: "))
circumference = 2 * math.pi * circleRadius

print(f"The circumference is: {round(circumference, 2)}cm")

# Area of the circle
areaRadius = float(input("Enter the area of circle: "))
area = math.pi * pow(areaRadius, 2)

print(f"The area is: {round(area, 2)}cm²")

# Hypotenuse
sideLegA_vertical_axis_Y = float(input("Enter the Y(side A) of square: "))
sideLegB_horizontal_axis_X = float(input("Enter the X(side B) of square: "))
hypotenuse = math.sqrt(
    pow(sideLegA_vertical_axis_Y, 2) * pow(sideLegB_horizontal_axis_X, 2)
)

print(f"Hypotenuse(side C) is: {hypotenuse}")
