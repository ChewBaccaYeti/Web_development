def calculator(a=0, b=0):
    """_summary_ -> Take two numbers and make operation with them. Only whole integers, no floats/doubles.

    Args:
        a (int, optional): _int_. Defaults to 0.
        b (int, optional): _int_. Defaults to 0.

    Returns:
        _type_: _int_
    """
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
                print("You have to enter operand -> \n(+ , - , *, ** , /, //, %)")
                continue


if __name__ == "__main__":
    calculator(a=0, b=0)
