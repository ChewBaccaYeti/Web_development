import sys
from pathlib import Path

from PyQt5.QtCore import Qt, QTime, QTimer
from PyQt5.QtGui import QFont, QFontDatabase
from PyQt5.QtWidgets import QApplication, QLabel, QVBoxLayout, QWidget


class DigitalClock(QWidget):
    def __init__(self):
        super().__init__()
        self.time_label = QLabel(self)  # init label
        self.timer = QTimer(self)  # init timer
        self.initUI()  # init GUI

    def initUI(self):
        self.setWindowTitle("Digital Clock")
        self.setGeometry(500, 500, 600, 200)  # window size

        vbox = QVBoxLayout()
        vbox.addWidget(self.time_label)  # set GUI widget
        self.setLayout(vbox)  # pass layout size props

        self.time_label.setAlignment(
            Qt.AlignmentFlag.AlignCenter
        )  # set position to be in center

        self.time_label.setStyleSheet("font-size: 150px;" "color: #26ff00;")
        self.setStyleSheet("background-color: black;")

        font_path = (
            Path(__file__).resolve().parents[3]
            / "Web_development"  # repository name, must much the dir of project
            / "assets"
            / "fonts"
            / "ds_digital"
            / "DS-DIGIT.TTF"
        )
        font_id = QFontDatabase.addApplicationFont(str(font_path))
        if font_id < 0:
            raise RuntimeError(f"Could not load font: {font_path}")
        font_family = QFontDatabase.applicationFontFamilies(font_id)[
            0
        ]  # working with the List, must get first index in it so there is [0]
        my_font = QFont(font_family, 150)  # pass font & its size
        self.time_label.setFont(my_font)  # set my font

        self.timer.timeout.connect(self.update_time)  # real-time update
        self.timer.start(1000)  # every 1 second

        self.update_time()

    def update_time(self):
        current_time = QTime.currentTime().toString("hh:mm:ss")  # set timer format
        self.time_label.setText(current_time)  # pass real time prop to label


if __name__ == "__main__":
    app = QApplication(sys.argv)
    clock = DigitalClock()
    clock.show()  # appear GUI window
    sys.exit(app.exec_())
