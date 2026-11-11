
def validateUserNameInput() :
    username = str(input('Enter your username: '))
    
    if len(username) > 12 :
        print('Your username must be equal or less to/then 12 characters')
    elif not username.find(' ') == -1 :
        print('Your username must not contain spaces')
    elif not username.isalpha() :
        print('Your username must not contain digits')
    else :
        print(f'You are welcome: {username}')

validateUserNameInput()