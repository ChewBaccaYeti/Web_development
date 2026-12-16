from tabulate import tabulate


def dicts():
    programming_dictionary = {
        "monday": 1,
        "Tuesday": 2,
        "Wednesday": 3,
        "Thursday": 4,
        "Friday": 5,
    }

    programming_dictionary["Saturday"] = 6
    print(programming_dictionary)

    for key in programming_dictionary:
        print(key)
        print(programming_dictionary[key])

    print("\n======")

    student_scores = {
        "Harry": 88,
        "Ron": 78,
        "Hermione": 95,
        "Draco": 75,
        "Neville": 60,
    }
    student_grades = {}

    for key in student_scores:
        grade = student_scores[key]

        if grade > 91:
            grade = "Outstanding"
        elif grade > 81 and grade < 90:
            grade = "Exceeds Expectations"
        elif grade > 71 and grade < 80:
            grade = "Acceptable"
        else:
            grade = "Fail"

        student_grades[key] = grade
    print(student_grades)

    print("\n======")

    travel_log = {
        "France": {
            "cities_visited": ["Paris", "Lille", "Dijon"],
            "total_visits": 7,
        },
        "Germany": {
            "cities_visited": ["Berlin", "Munich", "Stuttgart"],
            "total_visits": 5,
        },
        "Ukraine": {
            "cities_visited": ["Kyiv", "Kharkiv", "Odessa"],
            "total_visits": 12,
        },
    }

    rows = []

    for country, details in travel_log.items():
        rows.append(
            [
                country,
                ", ".join(details["cities_visited"]),
                details["total_visits"],
            ]
        )

    print(travel_log["France"]["cities_visited"][1])  # Lille
    print(travel_log["Germany"]["cities_visited"][2])  # Stuttgart
    print(
        tabulate(
            rows, headers=["Country", "Cities visited", "Total visits"], tablefmt="grid"
        )
    )

    print("\n======")

    nested_list = ["A", ["B", "C", ["D", "E", "F"]], "G"]
    print(nested_list[1][2][0])  # D

    print("\n======")


dicts()
