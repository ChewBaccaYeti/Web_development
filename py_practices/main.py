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

# input('How you doing?\n')
# greeting = input('What is your name? ')

# age = 29
# age = int(input('How old are you? '))
# age += 1

# print(f'Hello {greeting}!\nYou are {age} years old!')

#! Rectangle Area calc
# length = float(input('Enter the length: \n'))
# width = float(input('Enter the width: \n'))
# area = int(length * width)

# print(f'The area is : {area}cm²')

#! Shopping Cart Program
# item = input('What you would like to buy? ')
# price = float(input('How much $ per each? '))
# quantity = int(input('How many? '))
# total = float(round(price * quantity))
# print(f'Your bought {quantity} X {item}/s for {price} per each. You total is: ${total}')
