import sys
from pathlib import Path

from PyQt5.QtCore import Qt
from PyQt5.QtGui import QFont, QIcon, QPixmap
from PyQt5.QtWidgets import (
    QApplication,
    QCheckBox,
    QGridLayout,
    QHBoxLayout,
    QLabel,
    QMainWindow,
    QPushButton,
    QVBoxLayout,
    QWidget,
)

BASE_DIR = Path(__file__).resolve().parents[4]
IMAGE_PATH = BASE_DIR / "assets" / "_.jpeg"


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Interplanet Commutator v.0.0.1")
        self.setGeometry(250, 250, 500, 500)  # X, Y, width, height
        self.setWindowIcon(QIcon((str(IMAGE_PATH))))

        self.initUI()

    def initUI(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)

        self.button = QPushButton("Click me!", self)
        self.label = QLabel("Hi!", self)
        self.checkbox = QCheckBox("Do you like pizza?", self)

        self.button.setGeometry(250, 100, 200, 100)
        self.button.setStyleSheet("font-size: 30px;")
        self.button.clicked.connect(self.on_click)

        self.label.setGeometry(150, 300, 200, 100)
        self.label.setStyleSheet("font-size: 30px;")

        self.checkbox.setGeometry(10, 0, 400, 100)
        self.checkbox.setStyleSheet("font-size: 20px;" "font-family: Arial")
        self.checkbox.setChecked(False)
        self.checkbox.stateChanged.connect(self.checkbox_changed)

    def checkbox_changed(self, state):
        if state == Qt.CheckState.Checked:
            print("I do like pizza.")
        else:
            print("I do NOT like pizza.")

        # label_1 = QLabel("#1", self)
        # label_2 = QLabel("#2", self)
        # label_3 = QLabel("#3", self)
        # label_4 = QLabel("#4", self)
        # label_5 = QLabel("#5", self)
        # label_6 = QLabel("#6", self)

        # label_1.setStyleSheet("background-color: red;")
        # label_2.setStyleSheet("background-color: blue;")
        # label_3.setStyleSheet("background-color: green;")
        # label_4.setStyleSheet("background-color: orange;")
        # label_5.setStyleSheet("background-color: purple;")
        # label_6.setStyleSheet("background-color: skyblue;")

        # vbox = QVBoxLayout()
        # hbox = QHBoxLayout()
        # grid = QGridLayout()
        # grid.addWidget(label_1, 0, 0)
        # grid.addWidget(label_2, 0, 1)
        # grid.addWidget(label_3, 0, 2)
        # grid.addWidget(label_4, 1, 0)
        # grid.addWidget(label_5, 1, 1)
        # grid.addWidget(label_6, 1, 2)
        # central_widget.setLayout(grid)

        # label_iamge = QLabel("Hello", self)
        # label_iamge.setFont(QFont("Robotic", 16))
        # label_iamge.setGeometry(0, 0, 250, 250)  # X, Y, width, height
        # label_iamge.setStyleSheet(
        #     "color: skyblue;"
        #     "background-color: gold;"
        #     "font-weight: bold;"
        #     "font-style: italic;"
        #     "text-decoration: underline;"
        # )
        # label_iamge.setAlignment(Qt.AlignmentFlag.AlignTop) # VERTICALLY TOP
        # label_iamge.setAlignment(Qt.AlignmentFlag.AlignVCenter) # VERTICALLY CENTER
        # label_iamge.setAlignment(Qt.AlignmentFlag.AlignBottom) # VERTICALLY BOTTOM

        # label_iamge.setAlignment(Qt.AlignmentFlag.AlignRight) # HORIZONTALLY RIGHT
        # label_iamge.setAlignment(Qt.AlignmentFlag.AlignHCenter) # HORIZONTALLY CENTER
        # label_iamge.setAlignment(Qt.AlignmentFlag.AlignLeft) # HORIZONTALLY LEFT

        # label_iamge.setAlignment(
        #     Qt.AlignmentFlag.AlignHCenter
        #     | Qt.AlignmentFlag.AlignVCenter  # pyright: ignore[reportArgumentType]
        # )

        # pixmap = QPixmap(str(IMAGE_PATH))

        # if pixmap.isNull():
        #     print(f"*Failed to load image: {IMAGE_PATH}")
        # else:
        #     print(f"*Image loaded successfully: {IMAGE_PATH}")

        # label_iamge.setPixmap(pixmap)
        # label_iamge.setScaledContents(True)

        # label_iamge.setGeometry(
        #     (self.width() - label_iamge.width()) // 2,  # X
        #     (self.height() - label_iamge.height()) // 2,  # Y
        #     label_iamge.width(),
        #     label_iamge.height(),
        # )

    def on_click(self):
        print("Button clicked!")
        self.button.setText("WoW")
        self.button.setDisabled(False)
        # self.label.setText("Goodbye!")


def main():
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec_())


if __name__ == "__main__":
    main()
