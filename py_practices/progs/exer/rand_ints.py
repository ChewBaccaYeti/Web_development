import random

random_int = random.randint(0, 100)
print(random_int)

random_0_1 = random.random()
print(random_0_1)

heads = True
tails = False
if random_0_1 > 0.5:
    print(f"Heads: {heads}")
else:
    print("Tails:", tails)

random_0_1_on_10 = random.random() * 10
print(random_0_1_on_10)

random_float = random.uniform(0, 10)
print(random_float)
