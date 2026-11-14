class Student:
    
    count = 0
    total_gpa = 0
    
    def __init__(self, name, age, gpa):
        self.name = name
        self.age = age
        self.gpa = gpa
        Student.count += 1
        Student.total_gpa += gpa

    # instance method
    def get_info(self):
        return f"{self.name}: {self.age}, {self.gpa}"
    
    @classmethod
    def get_count(cls):
        return f"Total number of students: {cls.count}"
    
    @classmethod
    def get_avg_gpa(cls):
        if cls.count == 0:
            return 0
        else:
            return f"Average GPA of students is: {cls.total_gpa / cls.count:.2f}"

student_1 = Student("SpongeBob", 29, 4.45)
student_1 = Student("Patrick", 36, 2.8)
student_1 = Student("Sandy", 27, 5.3)

print()
print(Student.get_count())
print()
print(Student.get_avg_gpa())
print()