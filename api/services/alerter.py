import os
import logging
# from twilio.rest import Client
# import smtplib

logger = logging.getLogger(__name__)

class AlerterService:
    def __init__(self):
        # Env variables are preferred for Vercel
        self.twilio_sid = os.getenv("TWILIO_ACCOUNT_SID")
        self.twilio_token = os.getenv("TWILIO_AUTH_TOKEN")
        self.twilio_phone = os.getenv("TWILIO_PHONE_NUMBER")
        self.dest_phone = os.getenv("DEST_PHONE_NUMBER", "+1234567890")
        
        self.email_user = os.getenv("EMAIL_USER")
        self.email_pass = os.getenv("EMAIL_PASS")
        self.dest_email = os.getenv("DEST_EMAIL", "alert@example.com")

    def trigger_alerts(self, message: str, level: str):
        """
        Triggers corresponding alerts based on system state.
        """
        logger.warning(f"ALERT TRIGGERED: {level} - {message}")
        print(f"ALERT LOG: {level} - {message}")
        
        self._send_sms(message)
        self._send_email(message)
        
    def _send_sms(self, message: str):
        if not all([self.twilio_sid, self.twilio_token, self.twilio_phone]):
            print("Twilio configs missing. Skipping actual SMS.")
            return
        
        try:
            # client = Client(self.twilio_sid, self.twilio_token)
            # msg = client.messages.create(
            #     body=message,
            #     from_=self.twilio_phone,
            #     to=self.dest_phone
            # )
            pass
        except Exception as e:
            print(f"Failed to send SMS: {e}")

    def _send_email(self, message: str):
        if not all([self.email_user, self.email_pass]):
            print("Email configs missing. Skipping actual email.")
            return
            
        print("Mock sending email...")
        pass
