import math
import random

def interpolFunc() :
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

    input('How you doing?\n')
    greeting = input('What is your name? ')

    age = 29
    age = int(input('How old are you? '))
    age += 1

    print(f'Hello {greeting}!\nYou are {age} years old!')

# interpolFunc()

def mathFunc() :
    x = 8.44
    y = 4
    z = 6.2

    result = round(x)
    print(result)

    result = abs(y)
    print(result)

    result = pow(4, 3)
    print(result)

    result = max(x, y, z)
    print(result)

    result = min(x, y, z)
    print(result)

    print(math.pi)
    print(math.e)
    print(math.sqrt(z))
    print(math.ceil(x))
    print(math.floor(x))

mathFunc()

def ifStateFunc() :
    age = int(input('Enter your age: '))
    isSunny = True
    isCold = True
    isCloudly = False

    if age < 18 :
        print('You can fuck, but not drink')
    elif age > 21 :
        print('Stop fucking around, go get drink and get serious')
    else :
        print('You are old enough')

    if isSunny and not isCold and not isCloudly:
        print('⛅️ 👍🏼')
    elif not isSunny and isCold and not isCloudly:
        print('🥶 👎🏼')
    elif not isSunny and not isCold or not isCloudly:
        print('❄️ 👍🏼')
    elif isSunny and not isCold :
        print('☀️ 👍🏼')
    elif isSunny or isCold :
        print('Autumn') 
    else :
        print('OK')

# ifStateFunc()

def ternaryFunc() : # conditional expression
    randNum = random.randint(-100, 100)
    isEvenNum = random.random() % 2 == 0
    ageCheck = random.randint(18, 60)

    print(f'Positive: {randNum}' if randNum > 0 else f'Negative: {randNum}')
    print(f'Even: {isEvenNum}' if isEvenNum else f'Odd: {isEvenNum}')
    print(f'Age passed: {ageCheck}' if ageCheck > 18 else f'Too old or too young: {ageCheck}')

ternaryFunc()