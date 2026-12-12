import random


def main():
    def randNumSumGenerator():
        value = []
        rand_num = random.randint(1, 152)

        for i in range(rand_num):
            value.append(rand_num)

        total_nums = sum(value)
        max_rand = max(value)

        print(f"Random sum: {total_nums}\nMax random num: {max_rand}")

    randNumSumGenerator()

    students_score = [
        13,
        1,
        2,
        6,
        20,
        16,
        15,
        4,
        3,
        7,
        8,
        10,
        12,
        18,
        19,
        14,
        11,
        9,
        17,
        5,
    ]

    score_sum = 0
    for score in students_score:
        score_sum += score

    max_score = 0
    for score in students_score:
        if score > max_score:
            max_score = score

    print(f"Max score with for loop: {max_score}")

    print(f"Score sum: {score_sum}\nMax score: {max(students_score)}")

    def gaussChallenge():
        accum = 0
        for i in range(1, 101):
            accum += i
        print("Gauss is satisfied:", accum)

    gaussChallenge()

    def fizzBuzz():
        for i in range(1, 101):
            if i % 3 == 0 and i % 5 == 0:
                print("FizzBuzz")
            elif i % 3 == 0:
                print("Fizz")
            elif i % 5 == 0:
                print("Buzz")
            else:
                print(i)

    fizzBuzz()


if __name__ == "__main__":
    main()
