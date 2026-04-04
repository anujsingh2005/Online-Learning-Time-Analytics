class RegressionAnalyzer:
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.slope = 0.0
        self.intercept = 0.0

    def fit(self):
        """Least squares linear regression.
        Computes slope (m) and intercept (b) for y = mx + b.
        """
        n = len(self.x)
        if n < 2:
            raise ValueError("Need at least 2 data points to fit a line.")

        sum_x  = sum(self.x)
        sum_y  = sum(self.y)
        sum_xy = sum(self.x[i] * self.y[i] for i in range(n))
        sum_x2 = sum(xi ** 2 for xi in self.x)

        denom = (n * sum_x2 - sum_x ** 2)
        if denom == 0:
            raise ValueError("All x values are identical — cannot fit a line.")

        self.slope     = (n * sum_xy - sum_x * sum_y) / denom
        self.intercept = (sum_y - self.slope * sum_x) / n
        return self.slope, self.intercept

    def predict(self, x):
        """Predict y for a given x using the fitted line."""
        return self.slope * x + self.intercept

    def r_squared(self):
        """R² score — how well the line fits the data (0 to 1)."""
        y_mean = sum(self.y) / len(self.y)
        ss_tot = sum((yi - y_mean) ** 2 for yi in self.y)
        ss_res = sum((self.y[i] - self.predict(self.x[i])) ** 2 for i in range(len(self.x)))
        if ss_tot == 0:
            return 1.0
        return 1 - (ss_res / ss_tot)