from data.data_manager import DataManager
from methods.interpolator import Interpolator
from methods.integrator import Integrator
from methods.regression_analyzer import RegressionAnalyzer
from methods.root_finder import RootFinder
from methods.ode_solver import ODESolver
from methods.statistics_analyzer import StatisticsAnalyzer


class Analytics:
    def __init__(self, filepath="data/sessions.json"):
        self.data_manager = DataManager(filepath)
        self.x, self.y = self.data_manager.get_time_series()
        self._build_components()

    def _build_components(self):
        """Initialise all numerical method components with current data."""
        self.interpolator = Interpolator(self.x, self.y)
        self.integrator   = Integrator(self.x, self.y)
        self.stats        = StatisticsAnalyzer(self.y)

        self.regression = RegressionAnalyzer(self.x, self.y)
        self.regression.fit()

        # Productivity peaks at 60 min — derivative = 0 at optimum
        def dprod(duration):
            return -2 * (duration - 60)

        self.root_finder = RootFinder(dprod)

        # Retention decay model: dy/dt = -0.1 * y  (Ebbinghaus forgetting)
        def retention_decay(t, y):
            return -0.1 * y

        self.ode_solver = ODESolver(retention_decay, y0=100.0, h=0.5)

    def run_full_analysis(self):
        """Run every numerical method and return combined results."""
        mid_x = (self.x[0] + self.x[-1]) / 2

        t_vals, y_vals = self.ode_solver.runge_kutta4(0, 10)

        return {
            "regression": {
                "slope":               round(self.regression.slope, 4),
                "intercept":           round(self.regression.intercept, 4),
                "r_squared":           round(self.regression.r_squared(), 4),
                "next_day_prediction": round(self.regression.predict(max(self.x) + 1), 2)
            },
            "integration": {
                "trapezoidal": round(self.integrator.trapezoidal(), 2),
                "simpsons":    round(self.integrator.simpsons_one_third(), 2)
            },
            "interpolation": {
                "at_day":  mid_x,
                "lagrange": round(self.interpolator.lagrange(mid_x), 2),
                "newton":   round(self.interpolator.newton_divided_diff(mid_x), 2)
            },
            "optimal_duration_min": round(self.root_finder.find_optimal_duration(), 2),
            "ode_retention": {
                "t": [round(t, 2) for t in t_vals[:10]],
                "y": [round(y, 4) for y in y_vals[:10]]
            },
            "statistics": {
                "mean":          round(self.stats.mean(), 2),
                "variance":      round(self.stats.variance(), 2),
                "std_deviation": round(self.stats.std_deviation(), 2)
            }
        }

    def show_summary(self):
        return {
            "total_sessions": len(self.data_manager.sessions),
            "subjects":       list(set(s.subject for s in self.data_manager.sessions)),
            "total_days":     len(self.x)
        }

    def predict_next_week(self):
        last_day = max(self.x)
        return {
            f"day_{i + 1}": round(self.regression.predict(last_day + i + 1), 2)
            for i in range(7)
        }

    def get_optimal_schedule(self):
        return {
            "optimal_duration_min": round(self.root_finder.find_optimal_duration(), 2)
        }