import datetime

date = datetime.date(2000, 1, 1)
today = datetime.date.today()

time = datetime.time(12, 30, 0)
now = datetime.datetime.now()

now = now.strftime("%H:%M:%S / %m-%d-%y")

targer_datetime = datetime.datetime(2000, 1, 1, 12, 30, 1)
current_datetime = datetime.datetime.now()

if targer_datetime < current_datetime:
    print("Target date has passed")
else:
    print("Target date has not passed")
