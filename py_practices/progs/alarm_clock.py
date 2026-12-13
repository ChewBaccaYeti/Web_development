import datetime
import time

import pygame


def set_alarm(alarm_time):
    print(f"\n*ALARM SET FOR -> {alarm_time}")

    alarm_sound = "../../assets/bonk.mp3"
    is_running = True

    while is_running:
        current_time = datetime.datetime.now().strftime("%H:%M:%S")
        print(current_time)

        if current_time == alarm_time:
            print("*WAKE UP*")
            is_running = False

            pygame.mixer.init()
            pygame.mixer.music.load(alarm_sound)
            pygame.mixer.music.play()

            while pygame.mixer.music.get_busy():
                time.sleep(1)

        time.sleep(1)


if __name__ == "__main__":
    alarm_time = input("*ENTER ALARM TIME->\n(HH:MM:SS) - ")
    set_alarm(alarm_time)
