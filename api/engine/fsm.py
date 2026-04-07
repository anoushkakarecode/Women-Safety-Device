from enum import Enum

class ThreatLevel(Enum):
    SAFE = "SAFE"
    SUSPICIOUS = "SUSPICIOUS"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"

class ThreatFSM:
    def __init__(self):
        self.state = ThreatLevel.SAFE

    def transition(self, risk_score: float) -> ThreatLevel:
        """
        Transition logic mimics the Verilog FSM.
        Risk score is a normalized value between 0 and 255.
        """
        if risk_score > 200:
            self.state = ThreatLevel.CRITICAL
        elif risk_score > 120:
            self.state = ThreatLevel.HIGH
        elif risk_score > 60:
            self.state = ThreatLevel.SUSPICIOUS
        else:
            self.state = ThreatLevel.SAFE
            
        return self.state
