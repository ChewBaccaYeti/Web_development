def calculator(a=0, b=0):
    result = 0
    a = int(input("Enter A: "))
    b = int(input("Enter B: "))

    while True:
        operand = input("Enter the operand: ")
        match operand:
            case "+":
                result = a + b
                print(f"Your result is: {result}")
                return result
            case "-":
                result = a - b
                print(f"Your result is: {result}")
                return result
            case "*":
                result = a * b
                print(f"Your result is: {result}")
                return result
            case "**":
                result = a**b
                print(f"Your result is: {result}")
                return result
            case "/":
                result = a / b
                print(f"Your result is: {result}")
                return result
            case "//":
                result = a // b
                print(f"Your result is: {result}")
                return result
            case "%":
                result = a % b
                print(f"Your result is: {result}")
                if a % b == 0:
                    print(f"{result} is EvEn")
                else:
                    print(f"{result} is Odd")
                return result
            case _:
                print("You have to enter operand(+ , - , *, ** , /, %).")
                continue


if __name__ == "__main__":
    calculator(a=0, b=0)
