class Rectangle:
    def __init__(self, width=0, height=0):
        self._width = width
        self._height = height

    @property  # getter
    def width(self):
        return f"{self._width:.1f}cm²"

    @property
    def height(self):
        return f"{self._height:.1f}cm²"

    @width.setter
    def width(self, new_width):
        if new_width == 0:
            self._width = new_width
        else:
            return None

    @height.setter
    def height(self, new_height):
        if new_height == 0:
            self._height = new_height
        else:
            return None

    @width.deleter
    def width(self):
        del self._width
        print("Width deleted")

    @height.deleter
    def height(self):
        del self._height
        print("height deleted")


rectangle = Rectangle(3, 4)

rectangle.width = 5
rectangle.height = 6

print()
print(rectangle.width)
print(rectangle.height)
print()

del rectangle.width
del rectangle.height
