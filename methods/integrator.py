class Integrator:
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.n_intervals = len(x) - 1

    def trapezoidal(self):
        """Trapezoidal rule — approximates area under the study-time curve."""
        total = 0.0
        for i in range(self.n_intervals):
            h = self.x[i + 1] - self.x[i]
            total += (h / 2) * (self.y[i] + self.y[i + 1])
        return total

    def simpsons_one_third(self):
        """Simpson's 1/3 rule — higher accuracy integration.
        Falls back to trapezoidal if number of intervals is odd.
        """
        n = self.n_intervals
        if n % 2 != 0:
            return self.trapezoidal()

        h = (self.x[-1] - self.x[0]) / n
        total = self.y[0] + self.y[-1]
        for i in range(1, n):
            total += 4 * self.y[i] if i % 2 != 0 else 2 * self.y[i]
        return (h / 3) * total

    def total_study_time(self):
        """Returns total estimated study time using trapezoidal rule."""
        return self.trapezoidal()