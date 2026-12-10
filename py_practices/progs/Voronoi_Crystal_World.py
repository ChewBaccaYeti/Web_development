import matplotlib.pyplot as plt
import numpy as np
from scipy.spatial import Voronoi, voronoi_plot_2d

points = np.random.rand(50, 2)

vor = Voronoi(points)

voronoi_plot_2d(vor)

plt.show()
