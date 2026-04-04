class RootFinder:
    def __init__(self, func, tolerance=1e-6, max_iter=100):
        self.func = func
        self.tolerance = tolerance
        self.max_iter = max_iter

    def bisection(self, a, b):
        """Bisection method — guaranteed to find root between a and b."""
        if self.func(a) * self.func(b) > 0:
            raise ValueError("f(a) and f(b) must have opposite signs.")

        for _ in range(self.max_iter):
            mid = (a + b) / 2
            if abs(self.func(mid)) < self.tolerance or (b - a) / 2 < self.tolerance:
                return mid
            if self.func(mid) * self.func(a) < 0:
                b = mid
            else:
                a = mid
        return (a + b) / 2

    def newton_raphson(self, x0):
        """Newton-Raphson method — fast convergence from initial guess x0."""
        x = x0
        h = 1e-5  # small step for numerical derivative

        for _ in range(self.max_iter):
            fx = self.func(x)
            if abs(fx) < self.tolerance:
                return x
            dfx = (self.func(x + h) - self.func(x - h)) / (2 * h)
            if dfx == 0:
                raise ValueError("Derivative is zero — cannot continue.")
            x = x - fx / dfx
        return x

    def find_optimal_duration(self):
        """Find the study duration (minutes) where productivity is maximised.
        We model productivity as peaking at 60 min — its derivative = 0 there.
        Tries bisection first, falls back to Newton-Raphson.
        """
        try:
            return self.bisection(10, 120)
        except Exception:
            return self.newton_raphson(60)