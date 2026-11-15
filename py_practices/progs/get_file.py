import os


def get_file():
    dir_path = "py_practices/progs"
    file_path = f"{dir_path}/check_RAM.py"

    if os.path.exists(file_path) and os.path.isfile(file_path) and os.path.isdir(dir_path):
        print(f"\n*IS FILE* -> '{file_path}'\n-> *EXISTS*\n")
        print(f"*IS DIRECTORY* -> '{dir_path}'\n-> *EXISTS*\n")
    else:
        print(f"*NEGATIVE*")


if __name__ == "__main__":
    get_file()
