class Animal:
    def __init__(self, name, is_alive):
        self.name = name
        self.is_alive = is_alive

    def eat(self):
        print(f"{self.name} is eating.")

    def sleep(self):
        print(f"{self.name} is sleeping.")


class Dog(Animal):
    def woof(self):
        print("WOOF!")


class Cat(Animal):
    def meow(self):
        print("MEOW!")


class Mouse(Animal):
    def squeek(self):
        print("SQUEEK!")


dog = Dog("Hector", True)
cat = Cat("Cadia", True)
mouse = Mouse("Retcher", True)

print()
print(f"{dog.name} is alive? {dog.is_alive}")
dog.eat()
dog.woof()
print()
print(f"{cat.name} is alive? {cat.is_alive}")
cat.eat()
cat.meow()
print()
print(f"{mouse.name} is alive? {mouse.is_alive}")
mouse.eat()
mouse.squeek()
print()
