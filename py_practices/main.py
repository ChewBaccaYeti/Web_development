name = 'Venedykt'
age = 29
job = 'Programmer'
salary = 5500.67
gpa = 4.45

message = f'Hello, {name}! You are {age} years old, you are a {job} and you have a good salary: ${salary}!'

is_best = True

if is_best:
    print('You are the best!')
else: 
    print('No another variant!!')

print(message) 

age = str(age)
age += '1'

gpa = int(gpa)

print(age)
print(gpa)

