import os
from flask import Flask, jsonify, render_template
from predictor import EVTelematicsPredictor
import logging

# Disable default werkzeug logs for cleaner console output
log = logging.getLogger('werkzeug')
log.setLevel(logging.ERROR)

app = Flask(__name__)
# Initialize EV Predictor Model singleton
ev_simulator = EVTelematicsPredictor()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/telemetry', methods=['GET'])
def get_telemetry():
    """Returns predictive real-time telemetry from the simulator."""
    data = ev_simulator.simulate_telemetry()
    return jsonify(data)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"EV Telemetry predictive dashboard starting at http://localhost:{port}")
    app.run(host='0.0.0.0', port=port, debug=False)
