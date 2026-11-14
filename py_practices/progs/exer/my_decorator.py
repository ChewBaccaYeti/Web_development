import time
from functools import wraps


def decorFunc():
    def timer(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            start_time = time.perf_counter()

            result = func(*args, **kwargs)

            end_time = time.perf_counter()
            execution_time = end_time - start_time

            print(
                f"Function '{func.__name__}'", f"executed in {execution_time:.4f} sec."
            )

            return result

        return wrapper

    def add_sprinkles(func):
        def wrapper(*args, **kwargs):
            print("**You add spinkles**")
            func(*args, **kwargs)

        return wrapper

    def add_fudge(func):
        def wrapper(*args, **kwargs):
            print("**You add fudge**")
            func(*args, **kwargs)

        return wrapper

    @add_sprinkles
    @add_fudge
    @timer
    def get_ice_cream(flavor):
        print(f"Take your {flavor} ice-cream")

    get_ice_cream("choco")


decorFunc()
