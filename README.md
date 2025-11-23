# Sanctum 🛡️
### The Personal Digital Fortress

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-stable-green.svg)
![Version](https://img.shields.io/badge/version-2.0.0-purple.svg)

**Sanctum** is a professional-grade, open-source cybersecurity dashboard designed for personal digital defense. It combines real-time network monitoring, dark web breach detection, and threat intelligence into a single, high-performance interface.

Built with a **FastAPI** backend and a **React (Vite)** frontend, Sanctum leverages **Scapy** for low-level network analysis and **Framer Motion** for a fluid, "Notion-style" user experience.

---

## 🚀 Key Features

### 📡 WiFi Sentry (Network Topology)
*   **Real-time ARP Scanning**: Uses `scapy` to discover all devices on your local network.
*   **Device Fingerprinting**: Identifies vendors (Apple, Google, etc.) via MAC address analysis.
*   **Intruder Detection**: Visualizes the network topology to spot unauthorized devices instantly.

### 🕵️‍♂️ Breach Radar
*   **Dark Web Surveillance**: Checks your email addresses against known data breaches.
*   **Detailed Reports**: Lists specific compromised databases and the type of data leaked (e.g., passwords, DOB).

### 🎣 Phishing Assassin
*   **Malicious URL Scanner**: Analyzes suspicious links for malware and phishing signatures.
*   **Threat Scoring**: Provides a 0-100 risk score based on heuristic analysis.

### 🖥️ Command Center
*   **System Monitoring**: Real-time visualization of CPU, RAM, and Network traffic.
*   **Global Threat Map**: (Simulation) Visualizes active threat vectors globally.

---

## 🛠️ Technical Stack

*   **Backend**: Python 3.10+, FastAPI, Uvicorn, Scapy, Psutil.
*   **Frontend**: React 18, Vite, TailwindCSS, Framer Motion, Recharts, Lucide Icons.
*   **Architecture**: RESTful API with a decoupled single-page application (SPA).

---

## ⚡ Quick Start

### Prerequisites
*   Python 3.10 or higher
*   Node.js 16 or higher
*   Linux/macOS (Recommended for Scapy functionality)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/sanctum.git
    cd sanctum
    ```

2.  **Run the setup script:**
    This will create a virtual environment, install Python dependencies, and install Node.js modules.
    ```bash
    ./scripts/setup.sh
    ```

3.  **Launch Sanctum:**
    This starts both the backend API and the frontend dev server.
    ```bash
    ./scripts/run.sh
    ```

4.  **Access the Dashboard:**
    Open your browser and navigate to `http://localhost:5173`.

---

## 🔒 Security Note
Sanctum performs active network scanning. Ensure you have permission to scan the network you are connected to. The developers are not responsible for misuse of this tool.

---

## 💼 License
Distributed under the MIT License. See `LICENSE` for more information.
