from flask import Blueprint, request, jsonify
from analytics import Analytics
from models.study_session import StudySession
from data.data_manager import DataManager

api = Blueprint("api", __name__)


# ── Sessions ──────────────────────────────────────────────────────────────────

@api.route("/sessions", methods=["GET"])
def get_sessions():
    dm = DataManager()
    return jsonify([s.to_dict() for s in dm.sessions])


@api.route("/session", methods=["POST"])
def add_session():
    body = request.get_json()
    session = StudySession.from_dict(body)
    dm = DataManager()
    dm.add_session(session)
    return jsonify({"message": "Session added", "session": session.to_dict()}), 201


# ── Analysis ──────────────────────────────────────────────────────────────────

@api.route("/analysis/full", methods=["GET"])
def full_analysis():
    return jsonify(Analytics().run_full_analysis())


@api.route("/analysis/summary", methods=["GET"])
def summary():
    return jsonify(Analytics().show_summary())


@api.route("/analysis/predict", methods=["GET"])
def predict():
    return jsonify(Analytics().predict_next_week())


@api.route("/analysis/optimal", methods=["GET"])
def optimal():
    return jsonify(Analytics().get_optimal_schedule())


@api.route("/analysis/regression", methods=["GET"])
def regression():
    a = Analytics()
    return jsonify({
        "slope":     round(a.regression.slope, 4),
        "intercept": round(a.regression.intercept, 4),
        "r_squared": round(a.regression.r_squared(), 4)
    })


@api.route("/analysis/integration", methods=["GET"])
def integration():
    a = Analytics()
    return jsonify({
        "trapezoidal": round(a.integrator.trapezoidal(), 2),
        "simpsons":    round(a.integrator.simpsons_one_third(), 2)
    })


@api.route("/analysis/interpolate", methods=["GET"])
def interpolate():
    x = float(request.args.get("x", 0))
    a = Analytics()
    return jsonify({
        "x":       x,
        "lagrange": round(a.interpolator.lagrange(x), 2),
        "newton":   round(a.interpolator.newton_divided_diff(x), 2)
    })


@api.route("/analysis/ode", methods=["GET"])
def ode():
    t_end = float(request.args.get("t_end", 10))
    a = Analytics()
    t_vals, y_vals = a.ode_solver.runge_kutta4(0, t_end)
    return jsonify({"t": t_vals, "y": y_vals})


@api.route("/analysis/stats", methods=["GET"])
def stats():
    a = Analytics()
    return jsonify({
        "mean":          round(a.stats.mean(), 2),
        "variance":      round(a.stats.variance(), 2),
        "std_deviation": round(a.stats.std_deviation(), 2)
    })