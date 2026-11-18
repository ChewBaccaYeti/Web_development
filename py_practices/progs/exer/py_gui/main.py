import sys
from pathlib import Path

from PyQt5.QtCore import Qt
from PyQt5.QtGui import QFont, QIcon, QPixmap
from PyQt5.QtWidgets import QApplication, QLabel, QMainWindow

BASE_DIR = Path(__file__).resolve().parents[4]
IMAGE_PATH = BASE_DIR / "assets" / "_.jpeg"


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Interplanet Commutator v.0.0.1")
        self.setGeometry(250, 250, 500, 500)  # X, Y, width, height
        self.setWindowIcon(QIcon((str(IMAGE_PATH))))

        label = QLabel("Hello", self)
        label.setFont(QFont("Robotic", 16))
        label.setGeometry(0, 0, 250, 250)  # X, Y, width, height
        # label.setStyleSheet(
        #     "color: skyblue;"
        #     "background-color: gold;"
        #     "font-weight: bold;"
        #     "font-style: italic;"
        #     "text-decoration: underline;"
        # )
        # label.setAlignment(Qt.AlignmentFlag.AlignTop) # VERTICALLY TOP
        # label.setAlignment(Qt.AlignmentFlag.AlignVCenter) # VERTICALLY CENTER
        # label.setAlignment(Qt.AlignmentFlag.AlignBottom) # VERTICALLY BOTTOM

        # label.setAlignment(Qt.AlignmentFlag.AlignRight) # HORIZONTALLY RIGHT
        # label.setAlignment(Qt.AlignmentFlag.AlignHCenter) # HORIZONTALLY CENTER
        # label.setAlignment(Qt.AlignmentFlag.AlignLeft) # HORIZONTALLY LEFT

        label.setAlignment(
            Qt.AlignmentFlag.AlignHCenter
            | Qt.AlignmentFlag.AlignVCenter  # pyright: ignore[reportArgumentType]
        )

        pixmap = QPixmap(str(IMAGE_PATH))

        if pixmap.isNull():
            print(f"Failed to load image: {IMAGE_PATH}")
        else:
            print(f"Image loaded successfully: {IMAGE_PATH}!")

        label.setPixmap(pixmap)
        label.setScaledContents(True)

        label.setGeometry(
            (self.width() - label.width()) // 2,  # X
            (self.height() - label.height()) // 2,  # Y
            label.width(),
            label.height(),
        )


def main():
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec_())


if __name__ == "__main__":
    main()
