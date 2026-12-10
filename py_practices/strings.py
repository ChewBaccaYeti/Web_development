#!/usr/bin/env python

msg = "It's a sunny day"
quote = 'She said, "Hello!"'

my_str = "HelLo WoRld"
my_str_1 = "Hello"
my_str_2 = "World"
name = "John Doe"
onlyDigits = "1234567890"
onlyChars = "qwertyuiop"
combStr = "§±1q2w3e4r5t6y7u8i9o0-=p!@#$%ˆ&*()_+"
age = 26
phone = "1-234-567-8910"

str_plus_str = my_str_1 + " " + my_str_2
print(str_plus_str)  # Hello World

sound = "ha"
repeated_sound = sound * 3
print(repeated_sound)  # hahaha

name_and_age = name + str(age)
print(name_and_age)  # John Doe26

name_and_age = f"My name is {name} and I am {age} years old"
print(name_and_age)  # My name is John Doe and I am 26 years old

print("Hello" in quote)  # True
print("B" in msg)  # False
print(msg, len(msg))  # 16
print(msg[3])  # s
print(msg[-2])  # a
print(msg[0:6])
print(msg[:6])  # same result
print(msg[0:])
print(msg[2:7:3])  # 'a
print(my_str[::-1])  # dlrow olleH
# print(msg[start:stop:step?])

# string methods
print(my_str.capitalize())
print(my_str.upper())
print(my_str.lower())
print(my_str.find("o"))  # 4
print(my_str.rfind("W"))  # 6
print(onlyDigits.isdigit())  # True
print(onlyChars.isalpha())  # True
print(combStr.isdigit())  # False
print(combStr.isalpha())  # False
print(phone.count("-"))  # 3
print(phone.replace("-", "_"))  # - > _ 1_234_567_8910


def stringIndexing():
    credit_card_num = "7564-2852-1436-4259"
    last_digits = credit_card_num[-4:]
    print(f"XXXX-XXXX-XXXX-{last_digits}")

    print(credit_card_num[0])
    print(credit_card_num[:9])
    print(credit_card_num[4:9])
    print(credit_card_num[4:])
    print(credit_card_num[-1])
    print(credit_card_num[::2])
    print(credit_card_num[::-1])  # reverse the str


stringIndexing()
