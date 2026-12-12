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


def employeeCard():
    first_name = 'John'
    last_name = 'Doe'
    full_name = first_name + ' ' + last_name
    address = '123 Main Street'
    address += ', Apartment 4B'
    employee_age = 28
    employee_info = full_name + ' is ' + str(employee_age) + ' years old'
    print(employee_info)
    experience_years = 5
    experience_info = 'Experience: ' + str(experience_years) + ' years'
    print(experience_info)
    position = 'Data Analyst'
    salary = 75000
    employee_card = f'Employee: {full_name} | Age: {employee_age} | Position: {position} | Salary: ${salary}'
    print(employee_card)
    employee_code = 'DEV-2026-JD-001'
    department = employee_code[0:3]
    print(department)
    year_code = employee_code[4:8]
    print(year_code)
    initials = employee_code[9:11]
    print(initials)
    
    email = 'alice.johnson@company.com'
    print(f'Email: {email}')

    at_position = email.find('@')
    print(f'Position of @: {at_position}')

    username = email[:at_position]
    print(f'Username: {username}')

    has_at = '@' in email
    print(f'Has @ symbol: {has_at}')

    has_com = '.com' in email
    print(f'Has .com: {has_com}')

    messy_name = '  sARaH dAVis  '
    print(f"Original name: '{messy_name}'")

    clean_name = messy_name.strip().title()
    print(f"Cleaned name: '{clean_name}'")

    messy_email = '  SARAH.DAVIS@COMPANY.COM  '
    clean_email = messy_email.strip().lower()
    print(f"Original email: '{messy_email}'")
    print(f"Cleaned email: '{clean_email}'")

    name_badge = clean_name.upper()
    print(f'Name badge: {name_badge}')

    job_title = 'sOFTWARE ENGINEER'
    clean_title = job_title.capitalize()
    print(f'Job title: {clean_title}')

    at_pos = clean_email.find('@')
    email_user = clean_email[:at_pos]

    print(f'Email: {clean_email}')
    print(f'Username: {email_user}')

    display_name = email_user.replace('.', ' ').title()
    print(f'Display name: {display_name}')

    phone = '123-456-7890'
    phone_clean = phone.replace('-', '')
    print(f'Phone with dashes: {phone}')
    print(f'Phone without dashes: {phone_clean}')

    full_address = '123 Main Street, Springfield, IL'
    address_parts = full_address.split(', ')
    print(f'Address parts: {address_parts}')

    rejoined = ' | '.join(address_parts)
    print(f'Rejoined: {rejoined}')

    employee_code = 'EMP-2024-SD'
    starts_with_emp = employee_code.startswith('EMP')
    ends_with_com = clean_email.endswith('.com')

    print(f'Code: {employee_code}')
    print(f'Starts with EMP: {starts_with_emp}')
    print(f'Clean email: {clean_email}')
    print(f'Ends with .com: {ends_with_com}')

    badge_is_upper = name_badge.isupper()
    print(f'Badge is uppercase: {badge_is_upper}')

    email_is_lower = clean_email.islower()
    print(f'Email is lowercase: {email_is_lower}')

    dot_count = clean_email.count('.')
    dash_count = employee_code.count('-')
    print(f'Dots in email: {dot_count}')
    print(f'Dashes in code: {dash_count}')


employeeCard()
