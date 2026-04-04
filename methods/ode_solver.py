class ODESolver:
    def __init__(self, func, y0, h=0.5):
        self.func = func    # dy/dt = func(t, y)
        self.y0 = y0        # initial value
        self.h = h          # step size
        self.t_values = []
        self.y_values = []

    def runge_kutta4(self, t0, t_end):
        """4th-order Runge-Kutta method.
        Solves the ODE from t0 to t_end and stores results.
        """
        t = t0
        y = self.y0
        self.t_values = [round(t, 6)]
        self.y_values = [round(y, 6)]

        while t < t_end - 1e-9:
            k1 = self.func(t,              y)
            k2 = self.func(t + self.h / 2, y + self.h * k1 / 2)
            k3 = self.func(t + self.h / 2, y + self.h * k2 / 2)
            k4 = self.func(t + self.h,     y + self.h * k3)

            y = y + (self.h / 6) * (k1 + 2 * k2 + 2 * k3 + k4)
            t = round(t + self.h, 10)

            self.t_values.append(round(t, 6))
            self.y_values.append(round(y, 6))

        return self.t_values, self.y_values

    def get_results(self):
        """Returns list of (t, y) tuples."""
        return [{"t": t, "y": y} for t, y in zip(self.t_values, self.y_values)]

    def plot_curve(self):
        """Returns t and y arrays ready for charting."""
        return {"t": self.t_values, "y": self.y_values}