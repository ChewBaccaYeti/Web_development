
file_data = input("Write data: ")

file_path = "out.txt"

try:
    with open(file_path, "x") as file: # "w" to write, "x" to write IF it doesn't exists
        file.write(file_data)
        print(f"*FILE {file_path} WAS CREATED W/: {file_data}*")
except FileExistsError:
    print("*THIS FILE ALREADY EXISTS*")