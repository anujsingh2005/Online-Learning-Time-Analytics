import math


class StatisticsAnalyzer:
    def __init__(self, data):
        self.data = data

    def mean(self):
        return sum(self.data) / len(self.data)

    def variance(self):
        m = self.mean()
        return sum((xi - m) ** 2 for xi in self.data) / len(self.data)

    def std_deviation(self):
        return math.sqrt(self.variance())

    def absolute_error(self, approx, exact):
        """| approx - exact |"""
        return abs(approx - exact)

    def relative_error(self, approx, exact):
        """| approx - exact | / | exact |"""
        if exact == 0:
            return float("inf")
        return abs((approx - exact) / exact)