import math


class Shape:  # Parent
    def __init__(self, name, color, is_filled):
        self.name = name
        self.color = color
        self.is_filled = is_filled

    def describe(self):
        print(
            f"\nIt is {self.color} {self.name}, {f'filled with {self.color} color' if self.is_filled else 'not filled'}."
        )


class Circle(Shape):
    def __init__(self, name, color, is_filled, radius):
        super().__init__(name, color, is_filled)  # invoke parent props and inherit
        self.radius = radius

    def describe(self):  # overriding Parent method
        print(
            f"\nIt is a {self.name} with an area of {math.pi * (self.radius * self.radius)}cm²"
        )
        super().describe()


class Square(Shape):
    def __init__(self, name, color, is_filled, width):
        super().__init__(name, color, is_filled)  # inherit
        self.width = width

    def describe(self):  # overriding Parent method
        print(f"\nIt is a {self.name} with an area of {self.width * self.width}cm²")
        super().describe()


class Triangel(Shape):
    def __init__(self, name, color, is_filled, width, height):
        super().__init__(name, color, is_filled)  # inherit
        self.width = width
        self.height = height

    def describe(self):  # overriding Parent method
        print(
            f"\nIt is a {self.name} with an area of {(self.width * self.height) / 2}cm²"
        )
        super().describe()


circle = Circle(name="Circle", color="Red", is_filled=True, radius=45)
square = Square(name="Square", color="Blue", is_filled=False, width=65)
triangle = Triangel(
    name="Triangel", color="Green", is_filled=True, width=85, height=105
)


circle.describe()
square.describe()
triangle.describe()


print()
print(
    f"Shape: {circle.name} ->\ncolor: {circle.color},\n{'Filled' if circle.is_filled else 'Hollow'},\nradius: {circle.radius}cm²"
)
print()
print(
    f"Shape: {square.name} ->\ncolor: {square.color},\n{'Filled' if square.is_filled else 'Hollow'},\nwidth: {square.width}cm"
)
print()
print(
    f"Shape: {triangle.name} ->\ncolor: {triangle.color},\n{'Filled' if triangle.is_filled else 'Hollow'},\nwidth: {triangle.width}cm,\nheight: {triangle.height}cm"
)
print()
