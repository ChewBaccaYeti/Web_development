import threading
import time


def walking_dog(dog):
    time.sleep(6)
    print(f"*DOG->{dog}*")


def take_out_thrash():
    time.sleep(2)
    print("*THRASH*")


def get_mail():
    time.sleep(4)
    print("*E-MAIL*")


chore_1 = threading.Thread(
    target=walking_dog, args=("Hector",)
)  # tuple as arg (, comma is essential)
chore_1.start()
chore_1.join()
chore_1.is_alive()

chore_2 = threading.Thread(target=take_out_thrash)
chore_2.start()
chore_2.join()
chore_2.is_alive()

chore_3 = threading.Thread(target=get_mail)
chore_3.start()
chore_3.join()
chore_3.is_alive()

print("All chores are completed.")
