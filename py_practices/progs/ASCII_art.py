from art import text2art

text = input("What's on your mind? ")

result = text2art(text)
print(result)

with open("ACSII_art.txt", "a") as f:
    print(result, file=f)
