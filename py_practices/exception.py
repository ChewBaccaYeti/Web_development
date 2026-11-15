try:
    number = int(input("Enter a number: "))
    print(1 / number)
except ZeroDivisionError:
    print("You can't dvide by zero, IDIOT!")
except ValueError:
    print("Only numbers please!")
except Exception:
    print("Something went wrong, MicroSoft!")
finally:
    print("Do some cleanup here.")
