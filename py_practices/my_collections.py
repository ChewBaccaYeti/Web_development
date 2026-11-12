def listFunc():
    fruits = [
        "apple",
        "banana",
        "pineapple",
        "coconut",
        "peach",
    ]  # List - ordered, changeable, accepts duplicates

    for fruit in fruits:
        print(fruit)

    # print(dir(fruits))
    print(fruits)
    print(fruits[::2])
    print(fruits[1:3])
    print(len(fruits))
    print("apple" in fruits)
    fruits.append("watermelon")
    print(fruits)
    fruits.remove("watermelon")
    print(fruits)
    fruits.insert(2, "lemon")
    print(fruits)
    fruits.reverse()
    print(fruits)
    fruits.sort()
    print(fruits)
    print(fruits.index("coconut"))
    print(fruits.count("coconut"))


listFunc()


def setFunc():
    fruits = {
        "apple",
        "banana",
        "pineapple",
        "coconut",
        "peach",
    }  # Set - immutable, unordered, NO duplicates, ADD/REMOVE is OK

    # can't be indexed because of unordered behaviour
    print(fruits)
    fruits.add("watermelon")
    print(fruits)
    fruits.remove("apple")
    print(fruits)
    fruits.pop()
    print(fruits)
    fruits.clear()
    print(fruits)


setFunc()


def tupleFunc():
    fruits = (
        "apple",
        "banana",
        "pineapple",
        "coconut",
        "peach",
    )  # Tuple - ordered and unchangeable, Duplicates. Faster
