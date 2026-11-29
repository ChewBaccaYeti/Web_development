import math
import os
import random
import sys
import time
from datetime import datetime as dt

import py_practices.progs.exer.my_module as m_m
from py_practices.progs.exer.classes.car_class import Car

print("\n*======START_OF_FILE======*")

print(os.path.exists("py_practices/progs/exer/car_class.py"))
print("Current directory:", os.getcwd())
print("Python paths:")

for path in sys.path:
    print(path)


def main():
    def interpolFunc():  # commented
        name = "Venedykt"
        age = 29
        job = "Programmer"
        salary = 5500.67
        gpa = 4.45

        message = f"Hello, {name}! You are {age} years old, you are a {job} and you have a good salary: ${salary}!"

        is_best = True

        if is_best:
            print("You are the best!")
        else:
            print("No another variant!!")

        print(message)

        age = str(age)
        age += "1"

        gpa = int(gpa)

        print(age)
        print(gpa)

        input("How you doing?\n")
        greeting = input("What is your name? ")

        age = 29
        age = int(input("How old are you? "))
        age += 1

        print(f"Hello {greeting}!\nYou are {age} years old!")

    # interpolFunc()

    print("\n======")

    def mathFunc():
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

    print("\n======")

    def ifStateFunc():  # commented
        age = int(input("Enter your age: "))
        isSunny = True
        isCold = True
        isCloudly = False

        if age < 18:
            print("You can fuck, but not drink")
        elif age > 21:
            print("Stop fucking around, go get drink and get serious")
        else:
            print("You are old enough")

        if isSunny and not isCold and not isCloudly:
            print("⛅️ 👍🏼")
        elif not isSunny and isCold and not isCloudly:
            print("🥶 👎🏼")
        elif not isSunny and not isCold or not isCloudly:
            print("❄️ 👍🏼")
        elif isSunny and not isCold:
            print("☀️ 👍🏼")
        elif isSunny or isCold:
            print("Autumn")
        else:
            print("OK ")

    # ifStateFunc()

    print("\n======")

    def ternaryFunc():  # conditional expression
        randNum = random.randint(-100, 100)
        isEvenNum = random.random() % 2 == 0
        ageCheck = random.randint(18, 60)

        print(f"Positive: {randNum}" if randNum > 0 else f"Negative: {randNum}")
        print(f"Even: {isEvenNum}" if isEvenNum else f"Odd: {isEvenNum}")
        print(
            f"Age passed: {ageCheck}"
            if ageCheck > 18
            else f"Too old or too young: {ageCheck}"
        )

    ternaryFunc()

    print("\n======")

    def formatSpecifiersFunc():
        price1 = 8.1584
        price2 = -34.512465
        price3 = 101.10101010
        price4 = 1111.111
        price5 = 2222.222

        print(
            f"{price1:.2f} {price2:.3f} {price3:.4f} \n======\n {price4:10} / {price5:010} \n {price4:<10} / {price5:>10} \n {price4:^10} / {price5:^10} \n {price4:+} / {price5:-} \n {price4:,} / {price5:+,.1f}"
        )

    formatSpecifiersFunc()

    print("\n======")

    def whileLoopFunc():  # commented
        name = str(input("Enter name: "))
        age = int(input("Enter age: "))
        num = int(input("Enter # betweem 1 - 10: "))
        while name == "":
            print("No name")
            name = str(input("Enter name: "))

        print(f"Your name: {name}")

        while age < 0:  # pyright: ignore[reportOperatorIssue]
            print("No age")
            age = str(input("Enter age: "))

        print(f"Your age: {age}")

        while num < 1 or num > 10:
            print("Invalid num")
            num = int(input("Enter # betweem 1 - 10: "))

        print(f"Your num is: {num}")

    # whileLoopFunc()

    print("\n======")

    def forInFunc():  # commented
        message = "1234-qwer-5678-tyui"
        for x in range(1, 11):
            print(x)

        for z in reversed(range(1, 11)):
            print(z)

        for counter in message:
            print(counter)

        for y in range(1, 21):
            if y == 13:
                continue
            elif y == 19:
                break
            else:
                print(y)

    # forInFunc()

    print("\n======")

    def nestedLoopFunc():
        for x in range(3):
            for y in range(1, 11):
                print(y, end="")
            print()

    nestedLoopFunc()

    print("\n======")

    def twoDFunc():
        fruits = ["apple", "banana", "pineapple", "coconut", "peach"]
        vegetable = ["onion", "tomato", "potato", "cucumber", "carrots"]
        meat = ["deer", "fish", "chicken", "pork", "turkey"]

        groceries = [fruits, vegetable, meat]

        for collection in groceries:
            print(collection)
            for grocerie in collection:
                print(grocerie, end=" ")

        print(groceries[1][2])

        num_pad = ((1, 2, 3), (4, 5, 6), (7, 8, 9), ("*", 0, "#"))

        print()

        for row in num_pad:
            for num in row:
                print(num, end=" ")
            print()

    twoDFunc()

    print("\n======")

    def dictFunc():
        capitals = {
            "USA": "Washington D.C.",
            "Germany": "Berlin",
            "Poland": "Warsaw",
            "Ukraine": "Kyiv",
        }

        if capitals.get("Ukraine"):
            print("That capital exists")
        else:
            print("That capital doesn't exist")
        capitals.update({"Australia": "Sydney"})

        print(capitals)
        capitals.update({"China": "Beijing"})

        print(capitals)
        capitals.pop("USA")

        print(capitals)
        capitals.popitem()

        print(capitals)

        keys = capitals.keys()
        values = capitals.values()
        items = capitals.items()

        for key in keys:
            print(key)

        print()

        for value in values:
            print(value)

        print()

        for key, value in items:
            print(f"{key}: {value}")

    dictFunc()

    print("\n======")

    def randNumGenFunc():
        min = 1
        max = 100

        options = ("rock", "paper", "scissors")
        cards = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

        randNumber = random.randint(min, max)
        number = random.random()
        option = random.choice(options)

        print(randNumber, "\n", number, "\n", option)
        print("\n======")

        random.shuffle(cards)
        hand = random.sample(cards, k=4)

        print(cards)
        print(hand)

    randNumGenFunc()

    print("\n======")

    def ageCheck(age):
        # age = int(input("Enter age: "))

        if age < 18:
            print("You are too young ❌")
        else:
            print("Get in ✅")

    ageCheck(27)

    print("\n======")

    def display_invoice(username, amount, due_date):
        # username = input("Please, validate yourself: ")

        print(f"Greetings, {username}!")
        print(f"Your amount is ${amount}")
        print(f"Your due date is {due_date}")

    display_invoice("Venedykt", 1000000, dt.now())

    print("\n======")

    def divide(x, y):
        z = x / y
        return print(z)

    divide(974, 63)

    print("\n======")

    def full_name(first_name, last_name):
        # first_name = input("Enter first name: ")
        # last_name = input("Enter last name: ")
        fullName = first_name.capitalize() + " " + last_name.capitalize()

        return print(fullName)

    full_name("venedykt", "mitishov")

    print("\n======")

    def defaultArgsFunc(list_price, discount=0.2, tax=0.2):
        return list_price * (1 - discount) * (1 + tax)

    print(defaultArgsFunc(500, 0.3, 0.05))

    print("\n======")

    def countFunc(end, start=0):  # commented
        for x in range(start, end + 1):
            print(x)
            time.sleep(1)
        print("DONE")

    # countFunc(25, 20)

    print("\n======")

    def keyArgsFunc(greeting, title, status, first, last, age):
        print(f"{greeting}, {title} {status} {first} {last}, you are {age} years old")

        for x in range(1, 11):
            print(x, end=" ")

        print()
        print("1", "2", "3", "4", "5", "6", "7", "8", "9", "10", sep="_")

    keyArgsFunc(
        greeting="Good day",
        title="Mr.",
        status=True,
        first="Venedykt",
        last="Mitishov",
        age=29,
    )

    print("\n====== *args")

    def arbitaryArgsFunc(*args):
        total = 0
        for arg in args:
            total += arg
        return total

    print(arbitaryArgsFunc(1, 2, 3, 4, 5, 6, 7, 8, 9))

    print("\n====== **kwargs")

    def arbitaryKwargsFunc(**kwargs):
        for key, value in kwargs.items():
            print(f"{key}:{value}")

    arbitaryKwargsFunc(
        street="123 Soifa city",
        country="Bulgaria",
        planet="Earth",
        age=100000000000000,
        isSafe=False,
    )

    print("\n====== *args, **kwargs")

    def shipping_label(*args, **kwargs):
        for arg in args:
            print(arg, sep=" ")
        for key, value in kwargs.items():
            print(f"{key}:{value}")
        print()
        print(f"{kwargs.get('street')}, {kwargs.get('country')},")
        print(f"{kwargs.get('planet')}, {kwargs.get('age')},")
        print(f"{kwargs.get('isSafe')}")

    shipping_label(
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        street="123 Soifa city",
        country="Bulgaria",
        planet="Earth",
        age=100000000000000,
        isSafe=False,
    )

    print("\n======")

    def guessWordFunc():  # commented
        word = "APPLE"
        letter = input("Guess a letter in secret word: ")

        if letter not in word:
            print(f"{letter} is not in word")
        else:
            print(f"{letter} in the word")

        grades = {"Sandy": "A", "Sammy": "B", "Joe": "C", "Kelly": "D"}
        student = input("Enter student's name: ")

        if student in grades:
            print(f"{student}'s grade is {grades[student]}")
        else:
            print(f"{student} was not found")

        email = "example@yahoo.com"

        if "@" in email and "." in email:
            print("Email is valid")

    # guessWordFunc()

    print("\n======")

    def listComprehensionFunc():
        isTrue = True
        nums = [-1, -2, 3, 4, -5, 6, 7, 8, -9]

        doubles = []
        triples = [y * 3 for y in range(1, 11) if isTrue]
        squares = [z * z for z in range(1, 11) if isTrue]
        fruits = ["apple", "banana", "pineapple", "coconut", "peach"]
        fruit_char = [fruit[0] for fruit in fruits]
        positive_nums = [num for num in nums if num >= 0]
        negative_nums = [num for num in nums if num < 0]
        even_nums = [num for num in nums if num % 2 == 0]
        odd_nums = [num for num in nums if num % 2 == 1]

        for x in range(1, 11):
            doubles.append(x * 2)

        print(doubles)
        print(triples)
        print(squares)
        print()
        print(fruits)
        print(fruit_char)
        print()
        print(positive_nums)
        print(negative_nums)
        print(even_nums)
        print(odd_nums)

    listComprehensionFunc()

    print("\n======")

    def switchCaseFunc():  # commented
        day = int(input("Enter the day of week (digit): "))
        match day:
            case 1:
                print("Monday")
            case 2:
                print("Tuesday")
            case 3:
                print("Wednesday")
            case 4:
                print("Thursday")
            case 5:
                print("Friday")
            case 6:
                print("Saturday")
            case 7:
                print("Sunday")

        def isWeekday(weekDay=1):
            weekDay = int(input("Enter the weekday (digit): "))
            match weekDay:
                case 1 | 2 | 3 | 4 | 5:
                    print("It is weekday")
                    return True
                case 6 | 7:
                    print("It is weekend")
                    return False

        isWeekday(4)

    # switchCaseFunc()

    print("\n======")

    print(m_m.square(6))
    print(m_m.cube(6))
    print(m_m.circumference(6))
    print(m_m.area(6))

    print("\n======")

    car = Car("Mustang", 2024, "Blue", False, 350000)
    car.drive()
    car.stop()
    car.describe()

    print("Car: ", car.model, car.year, car.color, car.for_sale, car.price)

    print("\n======")

    def my_map(my_func, my_iter):
        result = []
        for item in my_iter:
            new_item = my_func(item)
            result.append(new_item)
        return result

    nums = [3, 5, 7, 4, 2, 6]

    cubed = my_map(lambda X: X**3, nums) # anonym function
    print(cubed)

    print("\n======")


    class Solution:
        def romanToInt(self, s: str) -> int:
            roman_digits = {
                "I": 1,
                "V": 5,
                "X": 10,
                "L": 50,
                "C": 100,
                "D": 500,
                "M": 1000,
            }
            total = 0
            i = 0
            while i < len(s):
                value = roman_digits[s[i]]
                if i + 1 < len(s) and roman_digits[s[i + 1]] > value:
                    total -= value
                else:
                    total += value
                i += 1
            return total


print("\n======")


if __name__ == "__main__":
    main()


print("\n*======END_OF_FILE======*")
