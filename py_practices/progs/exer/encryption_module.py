import string
import random


def encryption():
    digits_encryp = " \n" + string.digits
    chars_encryp = string.ascii_letters + string.punctuation
    assets_encryp = list(dict.fromkeys(digits_encryp + chars_encryp))
    key_encryp = assets_encryp.copy()

    random.shuffle(key_encryp)

    print(f"\nassets: {assets_encryp}\nkey: {key_encryp}\n")
    
    #ENCRYPT
    plain_text = input("Enter a message to encrypt: ")
    cipher_text = ""

    for letter in plain_text:
        index = assets_encryp.index(letter)
        cipher_text += key_encryp[index]

    print(f"\n*Original message*: {plain_text}\n#Encrypted message#: {cipher_text}\n")

    #DECRYPT
    cipher_text = input("Enter a message to decrypt: ")
    plain_text = ""

    for letter in cipher_text:
        index = key_encryp.index(letter)
        plain_text += assets_encryp[index]
    
    print(f"\n#Encrypted message#: {cipher_text}\n*Original message*: {plain_text}\n")

if __name__ == "__main__":
    encryption()