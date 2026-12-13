# It is look like a duck, quakcs like a duck, it must be a duck.


class Animal:
    alive = True


class Dog(Animal):
    def speak(self):
        print("WOOF!")


class Cat(Animal):
    def speak(self):
        print("MEOW!")


class Car:
    alive = False

    def speak(self):
        print("VROOM!")

    def horn(self):
        print("HONK!")


animals = [Dog(), Cat(), Car()]


print()


for animal in animals:
    animal.speak()
    print(animal.alive)

car = Car()
print(car.horn())


print()
