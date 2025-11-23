from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Sanctum API",
    description="Backend for Sanctum - Personal Cyber Defense Dashboard",
    version="1.0.0"
)

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online", "message": "Sanctum Backend is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# --- Modules ---
from app.breach_radar import check_email_breach, EmailRequest

@app.post("/api/breach-check")
def api_breach_check(request: EmailRequest):
    return check_email_breach(request.email)

from app.system_monitor import get_system_stats

@app.get("/api/system-stats")
def api_system_stats():
    return get_system_stats()

from app.phishing_assassin import scan_url, UrlRequest

@app.post("/api/phishing-check")
def api_phishing_check(request: UrlRequest):
    return scan_url(request.url)

from app.wifi_sentry import perform_scan

@app.get("/api/wifi-scan")
def api_wifi_scan():
    return perform_scan()
