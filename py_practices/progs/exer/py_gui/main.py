import sys

from PyQt5.QtCore import Qt
from PyQt5.QtGui import QFont, QIcon
from PyQt5.QtWidgets import QApplication, QLabel, QMainWindow


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Interplanet Commutator v.0.0.1")
        self.setGeometry(250, 250, 500, 500)
        self.setWindowIcon(QIcon("../../../../assets/_.jpeg"))

        label = QLabel("Hello", self)
        label.setFont(QFont("Robotic", 16))
        label.setGeometry(0, 0, 500, 100)
        label.setStyleSheet(
            "color: skyblue;"
            "background-color: gold;"
            "font-weight: bold;"
            "font-style: italic;"
            "text-decoration: underline;"
        )
        # label.setAlignment(Qt.AlignmentFlag.AlignTop) # VERTICALLY TOP
        # label.setAlignment(Qt.AlignmentFlag.AlignVCenter) # VERTICALLY CENTER
        # label.setAlignment(Qt.AlignmentFlag.AlignBottom) # VERTICALLY BOTTOM

        # label.setAlignment(Qt.AlignmentFlag.AlignRight) # HORIZONTALLY RIGHT
        # label.setAlignment(Qt.AlignmentFlag.AlignHCenter) # HORIZONTALLY CENTER
        # label.setAlignment(Qt.AlignmentFlag.AlignLeft) # HORIZONTALLY LEFT

        label.setAlignment(
            Qt.AlignmentFlag.AlignHCenter | Qt.AlignmentFlag.AlignVCenter # pyright: ignore[reportArgumentType]
        )


def main():
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec_())


if __name__ == "__main__":
    main()
