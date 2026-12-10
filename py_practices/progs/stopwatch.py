import sys

from PyQt5.QtCore import Qt, QTime, QTimer
from PyQt5.QtWidgets import QApplication, QLabel, QVBoxLayout, QHBoxLayout, QWidget, QPushButton

class StopWatch(QWidget):
    def __init__(self):
        super().__init__()
        self.time = QTime(0, 0, 0, 0)
        self.time_label = QLabel("I am Batman.", self) # init label placeholder
        self.start_button = QPushButton("Start", self) # buttons
        self.reset_button = QPushButton("Reset", self)
        self.stop_button = QPushButton("Stop", self)
        self.timer = QTimer(self)
        self.initUI() # init GUI


    def initUI(self):
        self.setWindowTitle("StopWatch") # Label naming
        
        vbox = QVBoxLayout() # vertical box
        vbox.addWidget(self.time_label)
        vbox.addWidget(self.start_button)
        vbox.addWidget(self.stop_button)
        vbox.addWidget(self.reset_button)
        
        self.setLayout(vbox)
        
        self.time_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        
        hbox = QHBoxLayout() # horizontal
        hbox.addWidget(self.start_button)
        hbox.addWidget(self.stop_button)
        hbox.addWidget(self.reset_button)
        
        vbox.addLayout(hbox)
        
        self.setStyleSheet("""
                        QPushButton, QLabel{
                            border-radius: 20px;
                            padding: 20px;
                            font-weight: bold;
                            font-family: calibri;
                        }
                        QPushButton{
                            font-size: 50px;
                            border: 2px solid #d81159
                        }
                        QLabel{
                            font-size: 120px;
                            background-color: #73d2de;
                        }
                        # QWidget{
                        #     background-color: #218380;
                        # }
                        """)
        self.start_button.clicked.connect(self.start) # buttons logic connection
        self.stop_button.clicked.connect(self.stop)
        self.reset_button.clicked.connect(self.reset)
        self.timer.timeout.connect(self.update_dispaly)

    def start(self):
        self.timer.start(10)

    def reset(self):
        self.timer.stop()
        self.time = QTime(0, 0, 0, 0)
        self.time_label.setText(self.format_time(self.time))

    def stop(self):
        self.timer.stop()

    def format_time(self, time):
        hours = time.hour()
        minutes = time.minute()
        seconds = time.second()
        millisecond = time.msec() // 10
        return f"{hours:02}:{minutes:02}:{seconds:02}:{millisecond:02}"

    def update_dispaly(self):
        self.time = self.time.addMSecs(10)
        self.time_label.setText(self.format_time(self.time))


if __name__ == "__main__":
    app = QApplication(sys.argv)
    stopwatch = StopWatch()
    stopwatch.show()
    sys.exit(app.exec_())