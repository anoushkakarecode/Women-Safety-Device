from collections import deque

class RiskCalculator:
    def __init__(self, window_size: int = 5):
        self.window_size = window_size
        self.history = deque(maxlen=window_size)
        
        # Configured weights
        self.weights = {
            "location": 0.30,
            "time": 0.15,
            "motion": 0.20,
            "audio": 0.35
        }

    def calculate_current_risk(self, location_risk: float, time_risk: float, motion_risk: float, audio_risk: float) -> float:
        """
        Inputs should be normalized 0-255.
        Returns combined risk score based on weighted factors.
        """
        raw_risk = (
            location_risk * self.weights["location"] +
            time_risk * self.weights["time"] +
            motion_risk * self.weights["motion"] +
            audio_risk * self.weights["audio"]
        )
        return raw_risk

    def add_and_get_moving_average(self, location_risk: float, time_risk: float, motion_risk: float, audio_risk: float) -> float:
        current_risk = self.calculate_current_risk(location_risk, time_risk, motion_risk, audio_risk)
        self.history.append(current_risk)
        
        # Calculate standard moving average over the window
        return sum(self.history) / len(self.history)
