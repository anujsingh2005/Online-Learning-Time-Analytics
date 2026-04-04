class StudySession:
    def __init__(self, subject, start_time, duration_min, productivity_score):
        self.subject = subject
        self.start_time = start_time        # day number (1, 2, 3 ...)
        self.duration_min = duration_min    # minutes studied
        self.productivity_score = productivity_score  # score out of 10

    def to_dict(self):
        return {
            "subject": self.subject,
            "start_time": self.start_time,
            "duration_min": self.duration_min,
            "productivity_score": self.productivity_score
        }

    @staticmethod
    def from_dict(data):
        return StudySession(
            data["subject"],
            data["start_time"],
            data["duration_min"],
            data["productivity_score"]
        )