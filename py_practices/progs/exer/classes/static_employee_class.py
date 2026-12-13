class Employee:

    def __init__(self, name, position):
        self.name = name
        self.position = position

    def get_info(self):
        return f"{self.name}: {self.position}"

    @staticmethod
    def is_valid_position(position):
        valid_positions = ["Manager", "Cook", "Cashier", "Janitor"]
        return position in valid_positions


employee_1 = Employee("Eugene Krabs", "Manager")
employee_2 = Employee("SpongeBob", "Cook")
employee_3 = Employee("Squidward Tentacles", "Chashier")
employee_4 = Employee("Patrick Star", "Driver")


print()
print(Employee.is_valid_position("Manager"))  # static
print(Employee.is_valid_position("Driver"))  # static
print()
print(employee_1.get_info())  # instance
print(employee_2.get_info())  # instance
print(employee_3.get_info())  # instance
print(employee_4.get_info())  # instance
print()
