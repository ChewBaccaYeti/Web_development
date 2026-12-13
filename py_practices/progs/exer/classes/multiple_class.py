class Animal:
    def __init__(self, name):
        self.name = name

    def sleep(self):
        print(f"{self.name} is sleeping.")

    def eat(self):
        print(f"{self.name} is eating.")


class Prey(Animal):
    def flee(self):
        print(f"{self.name} is fleeing.")


class Predator(Animal):
    def hunt(self):
        print(f"{self.name} is hunting.")


class Rabbit(Prey):
    pass


class Hawk(Predator):
    pass


class Fish(Prey, Predator):
    pass


rabbit = Rabbit("Pakk")
hawk = Hawk("Selt")
fish = Fish("Bulbi")

print()
rabbit.sleep()
rabbit.flee()
print()
hawk.hunt()
hawk.eat()
print()
fish.sleep()
fish.eat()
fish.flee()
fish.hunt()
print()
