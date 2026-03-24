document.addEventListener("DOMContentLoaded", () => {
    
    // UI Elements map
    const ui = {
        range: document.getElementById('range-val'),
        socBar: document.getElementById('soc-bar'),
        socVal: document.getElementById('soc-val'),
        sohVal: document.getElementById('soh-val'),
        motorTemp: document.getElementById('motor-temp-val'),
        batteryTemp: document.getElementById('battery-temp-val'),
        speed: document.getElementById('speed-val')
    };

    // Chart.js Setup
    const ctx = document.getElementById('telemetryChart').getContext('2d');
    
    // Gradients
    const gradientSpeed = ctx.createLinearGradient(0, 0, 0, 400);
    gradientSpeed.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
    gradientSpeed.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

    const gradientTemp = ctx.createLinearGradient(0, 0, 0, 400);
    gradientTemp.addColorStop(0, 'rgba(255, 85, 0, 0.5)');
    gradientTemp.addColorStop(1, 'rgba(255, 85, 0, 0.0)');

    Chart.defaults.color = '#8b949e';
    Chart.defaults.font.family = "'Rajdhani', sans-serif";

    const telemetryChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array(20).fill(''),
            datasets: [
                {
                    label: 'Speed (km/h)',
                    borderColor: '#ffffff',
                    backgroundColor: gradientSpeed,
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4,
                    data: Array(20).fill(0),
                    yAxisID: 'y'
                },
                {
                    label: 'Motor Temp (°C)',
                    borderColor: '#ff5500',
                    backgroundColor: gradientTemp,
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4,
                    data: Array(20).fill(0),
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { boxWidth: 12, usePointStyle: true }
                },
                tooltip: {
                    backgroundColor: 'rgba(22, 27, 34, 0.9)',
                    titleColor: '#00f0ff',
                    bodyColor: '#e6edf3',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255,255,255,0.05)' }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    suggestedMin: 0,
                    suggestedMax: 150
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: { drawOnChartArea: false },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });

    // Mock Telemetry Logic since Backend is unavailable
    let mockData = {
        soc: 100, soh: 98.5, speed: 0, motor_temp: 30, battery_temp: 25, estimated_range_km: 450
    };
    
    function fetchTelemetry() {
        // Mock simulation
        mockData.speed += (Math.random() * 20 - 9);
        mockData.speed = Math.max(0, Math.min(140, mockData.speed));
        mockData.soc -= (mockData.speed * 0.005);
        mockData.soc = Math.max(0, mockData.soc);
        mockData.motor_temp += (mockData.speed * 0.05 - (mockData.motor_temp - 22) * 0.1);
        mockData.motor_temp = Math.max(22, mockData.motor_temp);
        mockData.battery_temp += (mockData.speed * 0.02 - (mockData.battery_temp - 22) * 0.05);
        mockData.battery_temp = Math.max(22, mockData.battery_temp);
        
        let base_range = (mockData.soc / 100.0) * (mockData.soh / 100.0) * 450;
        mockData.estimated_range_km = Math.max(0, base_range).toFixed(1);

        updateDashboard({
            soc: mockData.soc.toFixed(2),
            soh: mockData.soh.toFixed(2),
            speed: mockData.speed.toFixed(1),
            motor_temp: mockData.motor_temp.toFixed(1),
            battery_temp: mockData.battery_temp.toFixed(1),
            estimated_range_km: mockData.estimated_range_km
        });
    }

    function updateDashboard(data) {
        // Update texts
        ui.range.textContent = data.estimated_range_km;
        ui.socVal.textContent = `${data.soc}%`;
        ui.sohVal.textContent = `${data.soh}%`;
        ui.motorTemp.textContent = `${data.motor_temp}°C`;
        ui.batteryTemp.textContent = `${data.battery_temp}°C`;
        ui.speed.textContent = `${data.speed} km/h`;

        // Update Progress bar colors and width based on SoC
        ui.socBar.style.width = `${data.soc}%`;
        
        let colorClass = 'neon-bg-green';
        if(data.soc < 20) colorClass = 'neon-bg-orange';
        else if(data.soc < 50) colorClass = 'neon-bg-blue';
        
        ui.socBar.className = `progress-fill ${colorClass}`;
        
        // Update Chart
        const labels = telemetryChart.data.labels;
        labels.push('');
        labels.shift();

        const speedData = telemetryChart.data.datasets[0].data;
        speedData.push(data.speed);
        speedData.shift();

        const tempData = telemetryChart.data.datasets[1].data;
        tempData.push(data.motor_temp);
        tempData.shift();

        telemetryChart.update('none'); // Update without full animation to be smooth
    }

    // Poll every 1 second
    setInterval(fetchTelemetry, 1000);
    // Initial fetch
    fetchTelemetry();
});
