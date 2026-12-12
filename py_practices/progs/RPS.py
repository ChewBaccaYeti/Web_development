import random

user_choice = (
    input("Enter your choice: Rock/R, Paper/P, Scissors/S: -> \n").strip().upper()
)
user_accum = None


if user_choice == "R":
    user_accum = 0
    print(f"Your choice is {user_choice}: {user_accum}")
elif user_choice == "P":
    user_accum = 1
    print(f"Your choice is {user_choice}: {user_accum}")
elif user_choice == "S":
    user_accum = 2
    print(f"Your choice is {user_choice}: {user_accum}")
else:
    print("Invalid char, try again.")


rps = ["Rock", "Paper", "Scissors"]
comp_accum = random.randint(0, 2)
comp_choice = rps[comp_accum]


if comp_accum == 0 and user_accum == 2:
    print("You lose.")
    print(comp_choice, comp_accum)
elif user_accum == 0 and comp_accum == 2:
    print("You lose.")
    print(comp_choice, comp_accum)
elif user_accum is not None and user_accum > comp_accum:
    print("You win!")
    print(
        comp_choice,
        comp_accum,
    )
elif user_accum is not None and user_accum == comp_accum:
    print("NEUTRAL*")
    print(user_choice, user_accum)
    print(comp_choice, comp_accum)
else:
    print("You lose.")
    print(comp_choice, comp_accum)
