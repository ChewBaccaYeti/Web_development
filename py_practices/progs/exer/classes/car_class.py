class Car:
    def __init__(self, model, year, color, for_sale, price):
        self.model = model
        self.year = year
        self.color = color
        self.for_sale = for_sale
        self.price = price

    def drive(self):
        print(f"Drive {self.color} {self.model}\n")

    def stop(self):
        print(f"Stop {self.color} {self.model}\n")

    def describe(self):
        print(f"{self.year}, {self.for_sale}, {self.price}\n")


my_car = Car("Seat", 2007, "Gray", True, 3500)
new_car = Car("Nissan", 2011, "Skyblue", False, 22000)

print(
    f"\nYour car is {my_car.model} of {my_car.year}, {my_car.color} color, has been sold to you with all responsibilities({my_car.for_sale}) by ${my_car.price} ->"
)
my_car.drive()
my_car.stop()
my_car.describe()
print(
    "Car: ",
    new_car.model,
    new_car.year,
    new_car.color,
    new_car.for_sale,
    new_car.price,
    "->",
)
new_car.drive()
new_car.stop()
new_car.describe()
