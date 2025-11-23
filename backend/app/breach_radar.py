import random
from pydantic import BaseModel

class EmailRequest(BaseModel):
    email: str

def check_email_breach(email: str):
    """
    Simulates a check against a breach database.
    In a real production app, this would call the HaveIBeenPwned API.
    """
    # Simulate a delay or API call
    
    # For demonstration, let's say 'victim@example.com' is always breached
    if "victim" in email.lower() or "hacked" in email.lower():
        return {
            "status": "breached",
            "breaches": [
                {
                    "name": "LinkedIn",
                    "date": "2021-06-29",
                    "data": ["Email", "Passwords", "Job Titles"]
                },
                {
                    "name": "Adobe",
                    "date": "2013-10-04",
                    "data": ["Email", "Password Hints", "Usernames"]
                }
            ],
            "summary": "Oh no! Your email was found in 2 known data breaches."
        }
    
    # Default to safe
    return {
        "status": "safe",
        "breaches": [],
        "summary": "Good news! No breaches found for this email."
    }
