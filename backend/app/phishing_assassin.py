from pydantic import BaseModel
import random
import time

class UrlRequest(BaseModel):
    url: str

def scan_url(url: str):
    """
    Simulates a URL scan using multiple antivirus engines (VirusTotal style).
    """
    # Simulate processing time
    time.sleep(1)
    
    url_lower = url.lower()
    
    # Simulate malicious detection
    if "malware" in url_lower or "phishing" in url_lower or "test" in url_lower or "virus" in url_lower:
        return {
            "status": "malicious",
            "score": 85,
            "engines_detected": 12,
            "total_engines": 60,
            "threat_type": "Phishing / Malware",
            "summary": "High risk detected. This URL is flagged by multiple security vendors."
        }
    
    # Simulate suspicious detection
    if "http://" in url_lower and "bank" in url_lower:
        return {
            "status": "suspicious",
            "score": 45,
            "engines_detected": 3,
            "total_engines": 60,
            "threat_type": "Unencrypted Login",
            "summary": "Suspicious activity. Site uses HTTP for sensitive keywords."
        }

    # Default to safe
    return {
        "status": "safe",
        "score": 0,
        "engines_detected": 0,
        "total_engines": 60,
        "threat_type": "None",
        "summary": "Clean. No threats found on this URL."
    }
