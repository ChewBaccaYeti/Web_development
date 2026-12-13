import csv
import json
import os
from pathlib import Path


def read_file():
    file_path = Path(input("*ENTER FILE TO READ* ->\n"))

    if file_path.suffix.lower() not in (".txt", ".csv", ".json"):
        print("* NEGATIVE: Unsupported file format*")
        return

    try:
        with open(file_path, "r", encoding="UTF-8") as file:
            if file_path.suffix.lower() == ".txt":
                content = file.read()
                print(content)
            elif file_path.suffix.lower() == ".json":
                content = json.load(file)
                print(content)
            elif file_path.suffix.lower() == ".csv":
                reader = csv.reader(file)
                for line in reader:
                    print(line)
            elif os.stat(file_path).st_size == 0:
                print("*FILE IS EMPTY*")
            else:
                print("* NEGATIVE: Unsupported file format*")
    except FileNotFoundError:
        print(f"* NEGATIVE: File or directory does not exist*")
    except PermissionError:
        print(f"* NEGATIVE: File or directory is restricted*")
    except json.JSONDecodeError:
        print("* NEGATIVE: Invalid JSON format*")


if __name__ == "__main__":
    read_file()
