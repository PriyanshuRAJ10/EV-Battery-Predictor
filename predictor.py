import math
import random
import time

class EVTelematicsPredictor:
    def __init__(self):
        # Initial states
        self.soc = 100.0  # State of Charge (%)
        self.soh = 98.5   # State of Health (%)
        self.total_capacity_kwh = 75.0
        self.current_speed = 0.0 # km/h
        self.motor_temp = 30.0   # Celsius
        self.battery_temp = 25.0
        self.ambient_temp = 22.0
        
        self.max_range_km = 450.0 # Range at 100% SoC and perfect conditions
        
        self.last_update_time = time.time()
        
    def simulate_telemetry(self):
        """Simulates EV state transitioning over real-time usage."""
        now = time.time()
        dt = now - self.last_update_time
        
        # Simulate driver behavior (varying acceleration/braking)
        target_speed = self.current_speed + random.uniform(-10.0, 15.0)
        target_speed = max(0.0, min(140.0, target_speed)) # max 140 km/h
        
        # Smooth speed adoption
        self.current_speed += (target_speed - self.current_speed) * 0.2
        
        # Battery discharging based on speed and temp
        if self.current_speed > 0:
            # higher speeds -> nonlinear power draw
            power_draw = (self.current_speed ** 1.8) * 0.005 + 5.0 # Basic load (AC etc)
            drain = power_draw * (dt / 3600.0) # kWh drained
            # Temp inefficiency
            if self.battery_temp < 15 or self.battery_temp > 35:
                drain *= 1.15
            
            self.soc -= (drain / self.total_capacity_kwh) * 100.0
        self.soc = max(0.0, self.soc)
        
        # Temps rise with speed
        self.motor_temp += (self.current_speed * 0.05 - (self.motor_temp - self.ambient_temp) * 0.1)
        self.motor_temp = max(self.ambient_temp, self.motor_temp)
        
        self.battery_temp += (self.current_speed * 0.02 - (self.battery_temp - self.ambient_temp) * 0.05)
        self.battery_temp = max(self.ambient_temp, self.battery_temp)
        
        self.last_update_time = now
        
        return {
            "soc": round(self.soc, 2),
            "soh": round(self.soh, 2),
            "speed": round(self.current_speed, 1),
            "motor_temp": round(self.motor_temp, 1),
            "battery_temp": round(self.battery_temp, 1),
            "estimated_range_km": self._predict_range()
        }
        
    def _predict_range(self):
        """Calculates dynamic range based on SoC, SoH and current temps."""
        base_range = (self.soc / 100.0) * (self.soh / 100.0) * self.max_range_km
        
        # Temp penalty
        temp_penalty = 1.0
        if self.battery_temp < 10:
            temp_penalty = 0.85 # winter range loss
        elif self.battery_temp > 40:
            temp_penalty = 0.90
            
        # Speed penalty
        speed_penalty = 1.0
        if self.current_speed > 100:
            speed_penalty = 0.8 # aggressive driving drops range
            
        current_range = base_range * temp_penalty * speed_penalty
        return round(max(0.0, current_range), 1)
