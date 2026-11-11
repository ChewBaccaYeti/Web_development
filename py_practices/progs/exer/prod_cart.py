
#! Shopping Cart Program
item = input('What you would like to buy? ')
price = float(input('How much $ per each? '))
quantity = int(input('How many? '))
total = float(round(price * quantity, 2))

print(f'Your bought {quantity} X {item}/s for {price} per each. You total is: ${total}')