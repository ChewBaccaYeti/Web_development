import random

words = ["облако", "река", "лампа", "собака", "книга", "ветер", "яблоко"]

words.append("стул")
words.extend(["валера", "сиська"])
random_word = random.choice(words)
random_idx = random.randint(0, 6)

print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")
for item in words:
    print(item)

print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")
print(words)
print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")
print(random_word)
print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")
print(words[random_idx])
print(">->->->->->->->->->->->->->->->->->->->->->->->->->->->->")

fruits = [
    "Strawberries",
    "Nectarines",
    "Apples",
    "Grapes",
    "Peaches",
    "Cherries",
    "Pears",
]
vegetables = ["Spinach", "Kale", "Tomatoes", "Celery", "Potatoes"]

dirty_dozen = [fruits, vegetables]

print(dirty_dozen[0][2])
