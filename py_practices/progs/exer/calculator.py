

def calculator(a=0, b=0):
    a = int(input("Enter A: "))
    b = int(input("Enter B: "))
    operand = input("Enter the operand: ")
    
    if operand == "+":
        result = a + b
        print(f"Your result is: {result}")
        return result
    elif operand == "-":
        result = a - b
        print(f"Your result is: {result}")
        return result
    elif operand == "*":
        result = a * b
        print(f"Your result is: {result}")
        return result
    elif operand == "**":
        result = a ** b
        print(f"Your result is: {result}")
        return result
    elif operand == "/":
        result = a / b
        print(f"Your result is: {result}")
        return result
    elif operand == "//":
        result = a // b
        print(f"Your result is: {result}")
        return result
    elif operand == "%":
        result = a % b
        print(f"Your result is: {result}")
        return result
    else:
        print('You have to enter operand(+ , - , *, ** , /, %).')


calculator(a=0, b=0)