import random


def are_you_playing_banjo(name):
    name = str(name)

    if name[0] == "R" or name[0] == "r":
        return name + " plays banjo"
    else:
        return name + " does not play banjo"


def zero_fuel(distance_to_pump, mpg, fuel_left):
    fuel_left = fuel_left * mpg

    if fuel_left >= distance_to_pump:
        return True
    else:
        return False


# Нахождение столлетия
def century(year):
    # result = year // 100
    # if year % 100 !=0:
    #     result = result + 1
    # return result
    return (year + 99) // 100  # !!! Капец как просто и логично!!


print(century(1984))
print(century(2000))


def find_needle(list):
    target = "needle"
    idx = list.index(target)

    if target in list:
        return f"found a {target} at position #{idx}"


haystack = ("bravo", "megaman", "needle", "barter", "kevin")
print(find_needle(haystack))


def opposite(number):
    return number * (-1)
    # return -number


print(opposite(5))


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


def getName():
    name = input("Please, enter your name: ")
    nlen = len(name)
    print(f"Hello, {name}! The length of your name is {nlen}")


# getName()


def what_is_the_time(time_in_mirror):
    hours, minutes = map(int, time_in_mirror.split(":"))

    r_min = (60 - minutes) % 60
    r_hour = (11 - hours) if minutes > 0 else (12 - hours)

    if r_hour <= 0:
        r_hour += 12

    hour_str = f"0{r_hour}" if r_hour < 10 else str(r_hour)
    min_str = f"0{r_min}" if r_min < 10 else str(r_min)

    real_time = f"{hour_str}:{min_str}"

    return print(real_time)


what_is_the_time("05:35")


print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")


def checkHeightAge():
    height = 170
    age = 16
    ticket_price = 0
    is_photo = True

    if height >= 120:
        print("You can ride")
        if age <= 12:
            ticket_price += 5
            print(f"${ticket_price}")
        elif age <= 18:
            ticket_price += 7
            print(f"${ticket_price}")
        elif age >= 45 and age <= 55:
            ticket_price = 0
            print(f"${ticket_price}")
        else:
            ticket_price += 12
            print(f"${ticket_price}")

        if is_photo:
            ticket_price += 3
            print(f"additional $3, full price is {ticket_price}")
        else:
            print("no photo")
    else:
        print("no")


checkHeightAge()


print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")


def pizzaOrder():
    total = 0
    pizza_size = input("Which size do you want? S, M, L: ").strip().upper()
    pepperoni = input("Do you want pepperoni? Y/N: ").strip().upper()
    extra_chees = input("Do you want extrachees? Y/N: ").strip().upper()

    if pizza_size == "S":
        total += 15
    elif pizza_size == "M":
        total += 20
    elif pizza_size == "L":
        total += 25
    else:
        print("Invalid size")

    if pepperoni == "Y":
        if pizza_size == "S":
            total += 2
        else:
            total += 3
    if extra_chees == "Y":
        total += 1
    print(f"Your total price is {total}")
    return total


pizzaOrder()


print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")


def treasureIsland():
    print("Welcome to the Treasure Island, lets find the one")

    left_or_right = input("Left of Right? L/R ").strip().upper()

    if left_or_right == "L":
        swim_or_wait = input("Swim or Wait? S/W ").strip().upper()
        if swim_or_wait == "W":
            which_door = (
                input("Which door? Red, Yellow or Blue? R/Y/B ").strip().upper()
            )
            if which_door == "Y":
                print("You Win!")
            else:
                print("Game Over.")
        else:
            print("Game Over.")
    else:
        print("Game Over.")


treasureIsland()
