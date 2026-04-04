class Interpolator:
    def __init__(self, x_points, y_points):
        self.x_points = x_points
        self.y_points = y_points

    def lagrange(self, x):
        """Lagrange interpolation — estimates y at a given x."""
        n = len(self.x_points)
        result = 0.0
        for i in range(n):
            term = self.y_points[i]
            for j in range(n):
                if j != i:
                    term *= (x - self.x_points[j]) / (self.x_points[i] - self.x_points[j])
            result += term
        return result

    def newton_divided_diff(self, x):
        """Newton's divided difference interpolation."""
        n = len(self.x_points)
        coeff = list(self.y_points)

        # Build divided difference coefficients
        for j in range(1, n):
            for i in range(n - 1, j - 1, -1):
                coeff[i] = (coeff[i] - coeff[i - 1]) / (self.x_points[i] - self.x_points[i - j])

        # Evaluate using Horner's method
        result = coeff[n - 1]
        for i in range(n - 2, -1, -1):
            result = result * (x - self.x_points[i]) + coeff[i]
        return result

    def fill_gaps(self, data):
        """Fill None values in data using Lagrange interpolation.
        data: list of [x, y] where some y may be None.
        """
        filled = []
        for x, y in data:
            if y is None:
                filled.append({"x": x, "y": round(self.lagrange(x), 2), "estimated": True})
            else:
                filled.append({"x": x, "y": y, "estimated": False})
        return filled