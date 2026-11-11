
#! Shopping Cart Program
# item = input('What you would like to buy? ')
# price = float(input('How much $ per each? '))
# quantity = int(input('How many? '))
# total = float(round(price * quantity, 2))

# print(f'Your bought {quantity} X {item}/s for {price} per each. You total is: ${total}')

def foodCart() :
    foods = []
    prices = []
    total = 0
    
    while True:
        food = input('Food to buy (q to quit): ')
        if food.lower() == 'q' :
            break
        
        price = float(input(f'Price for {food}: $'))
        foods.append(food)
        prices.append(price)

    print('------CART------')
        
    for food in foods :
        print(food, end=' ')
        
    for price in prices :
        total += price
    
    print()
    print(f'Your total is : ${total:.2}')

foodCart()