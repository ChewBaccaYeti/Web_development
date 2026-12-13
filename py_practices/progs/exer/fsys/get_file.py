import os


def get_file():
    dir_path = input("*ENTER /dir LOCATION: \n")
    file_path = input("*ENTER /file LOCATION: \n")
    location_path = os.path.join(dir_path, file_path)

    if (
        os.path.exists(location_path)
        and os.path.isdir(dir_path)
        and os.path.isfile(location_path)
    ):
        print(f"\n*IS FILE* -> '{file_path}'\n-> *EXISTS*\n")
        print(f"*IS DIRECTORY* -> '{dir_path}'\n-> *EXISTS*\n")
        print(f"* FULL PATH -> '{location_path}'\n")
    else:
        print(f"*NEGATIVE: File or directory does not exist*")


if __name__ == "__main__":
    get_file()
