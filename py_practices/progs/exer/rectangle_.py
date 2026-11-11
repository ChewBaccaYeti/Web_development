
def rectangle() :
    rows = int(input('# of rows: '))
    columns = int(input('# of columns: '))
    symbol = str(input('symbol to use: '))

    for x in range(rows) :
        for y in range(columns) :
            print(symbol, end='')
        print()

rectangle()
