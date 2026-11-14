class Student:

    class_year = 2023
    num_students = 0

    def __init__(self, name, age):
        self.name = name
        self.age = age
        Student.num_students += 1


SpongeBob = Student("SpongeBob", 29)
Patrick = Student("Patrick", 36)
Sandy = Student("Sandy", 27)
Garry = Student("Garry", 12)

print()
print(SpongeBob.name, SpongeBob.age)
print(Patrick.name, Patrick.age)
print(Sandy.name, Sandy.age)
print(Garry.name, Garry.age)
print()
print("Graduation year:", Student.class_year)
print("Number of students:", Student.num_students)
print()
