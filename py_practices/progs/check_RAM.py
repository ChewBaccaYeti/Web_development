import psutil
from exer.my_decorator import timer

memory = psutil.virtual_memory()


@timer
def check_RAM():
    def convert_bytes(size):
        # Convert bytes to gigabytes
        gb = size / (1024**3)
        return gb

    total_gb = convert_bytes(memory.total)
    available_gb = convert_bytes(memory.available)
    used_gb = convert_bytes(memory.used)

    total_print = f"\nTotal RAM: {total_gb:.3f} GB\n"
    available_print = f"Available RAM: {available_gb:.3f} GB\n"
    used_print = f"Used RAM: {used_gb:.3f} GB\n"
    usage_print = f"RAM Usage: {memory.percent}%\n"

    print(total_print, available_print, used_print, usage_print)

    result = [total_print, available_print, used_print, usage_print]
    with open("check_RAM.txt", "a") as f:
        print(result, file=f)


check_RAM()
