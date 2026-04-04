import json
import os
from models.study_session import StudySession

DEFAULT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sessions.json")


class DataManager:
    def __init__(self, filepath=None):
        filepath = filepath or DEFAULT_PATH
        self.filepath = filepath
        self.sessions = []
        self.load_data()

    def load_data(self):
        if os.path.exists(self.filepath):
            with open(self.filepath, "r") as f:
                raw = json.load(f)
                self.sessions = [StudySession.from_dict(d) for d in raw]

    def save_data(self):
        os.makedirs(os.path.dirname(self.filepath), exist_ok=True)
        with open(self.filepath, "w") as f:
            json.dump([s.to_dict() for s in self.sessions], f, indent=2)

    def add_session(self, session):
        self.sessions.append(session)
        self.save_data()

    def get_time_series(self):
        """Returns (x, y) where x = day numbers, y = duration in minutes."""
        x = [s.start_time for s in self.sessions]
        y = [s.duration_min for s in self.sessions]
        return x, y