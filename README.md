# EV Core Intelligence - Telemetry & Range Predictor

## Overview

This project is a real-time **Electric Vehicle (EV) Telemetry & Battery Range Predictor**. Engineered to demonstrate core competencies in **Automotive Software** and **Connected Mobility**, this application aligns directly with **KPIT Technologies'** focus on shaping the future of mobility. 

The system simulates dynamic EV telemetry (State of Charge, State of Health, Motor/Battery temperatures, and Speed) and calculates a dynamic range prediction utilizing a physics-inspired degradation model. The real-time telemetry is streamed to a beautiful, glassmorphic UI dashboard that visualizes data using dynamic charts and hardware-accelerated animations.

## Key Features
- **Dynamic Range Prediction**: Adjusts based on current speed, battery temperature (winter/summer range loss), and aggressive driving patterns.
- **Real-Time Telemetry Simulation**: Backend physical model simulating real-world battery kinetics and thermal dynamics.
- **Live Analytics Dashboard**: A specialized web UI with glassmorphic elements, neon-accented glowing indicators, and live charts built with Chart.js.
- **REST API Integration**: Clean separation of frontend and backend components querying a Python Flask API every second.

## Why this aligns with KPIT
KPIT focuses heavily on **Autonomous Driving & ADAS**, **Electric & Conventional Powertrain**, and **Connected Vehicles**. This project highlights skills in:
- **Vehicle Telematics & Data Visualization**: Handling high-frequency sensor data and presenting actionable insights.
- **Algorithm Development for EV Powertrains**: Creating physics-based algorithms for battery range prediction based on external factors (temperature, speed).
- **Full-Stack Automotive Software**: Demonstrating the ability to build end-to-end software tools, from backend simulation APIs to modern web-based monitoring dashboards.

## Prerequisites
- Python 3.8+
- Flask

## Installation & Setup

1. **Clone or Download** the repository to your local machine.
2. **Open a terminal** in the `ev-battery-predictor` directory.
3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
4. **Run the application**:
   ```bash
   python app.py
   ```
5. **View the Dashboard**:
   Open your browser and navigate to `http://localhost:5000`

## Tech Stack
- **Backend/Simulation**: Python, Flask
- **Frontend/UI**: HTML5, CSS3 (Vanilla Glassmorphism), JavaScript (Fetch API)
- **Data Visualization**: Chart.js
