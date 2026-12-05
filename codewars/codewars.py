def are_you_playing_banjo(name):
    name = str(name)
    if name[0] == 'R' or name[0] == 'r':
        return name + " plays banjo"
    else :
        return name + " does not play banjo"
    return name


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
    return (year + 99) // 100 # !!! Капец как просто и логично!!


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