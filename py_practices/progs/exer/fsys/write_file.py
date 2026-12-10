import csv
import json


def write_file():
    file_data = input("Write data: ")

    while file_data == "":
        print("*YOU HAVE TO ENTER THE DATA*")
        file_data = input("Write data: ")

    employees = ["Eugene", "SpongeBob", "Squidward", "Mihaela"]
    artist = {"name": "Mihaela Pounova", "age": 24, "job": "bossing around"}
    sheet = [
        ["Name->", "Age->", "Role->"],
        ["SpongeBob", "29", "Cook"],
        ["Patrick", "36", "Assistant"],
        ["Eugene", "55", "Manager"],
    ]

    file_txt = "out.txt"
    file_json = "out.json"
    file_csv = "out.csv"

    try:
        with open(
            file_txt, "x"
        ) as file:  # "w" to write, "x" to write IF it doesn't exists
            file.write(file_data)
            for employee in employees:
                file.write(employee + "\n")
            print(f"*FILE {file_txt} WAS CREATED W/: {file_data}*")
    except FileExistsError:
        print("*THIS FILE ALREADY EXISTS*")

    try:
        with open(
            file_json, "x"
        ) as file:  # "w" to write, "x" to write IF it doesn't exists
            json.dump(artist, file, indent=4)
            print(f"*FILE {file_json} WAS CREATED W/: {file_data}*")
    except FileExistsError:
        print("*THIS FILE ALREADY EXISTS*")

    try:
        with open(
            file_csv, "x", newline=""
        ) as file:  # "w" to write, "x" to write IF it doesn't exists
            writer = csv.writer(file)
            for row in sheet:
                writer.writerow(row)
            print(f"*FILE {file_csv} WAS CREATED W/: {file_data}*")
    except FileExistsError:
        print("*THIS FILE ALREADY EXISTS*")


if __name__ == "__main__":
    write_file()
