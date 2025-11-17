import React, { useState, useEffect } from 'react';
import MetricCard from './MetricCard';
import './Dashboard.css';

// A helper function to simulate a new data point
function getSimulatedData(prevHeartRate) {
  // Generate a random change between -2 and +2
  const change = Math.floor(Math.random() * 5) - 2; // -2, -1, 0, 1, 2
  const newHeartRate = prevHeartRate + change;

  // Keep it in a realistic range
  if (newHeartRate < 60) return 60;
  if (newHeartRate > 100) return 100;
  return newHeartRate;
}

function Dashboard() {
  // Use 'useState' to store our simulated data
  const [heartRate, setHeartRate] = useState(72);
  const [bloodPressure, setBloodPressure] = useState('120/80');
  const [status, setStatus] = useState('Stable');

  // Use 'useEffect' to run a timer
  useEffect(() => {
    // This function will run every 2 seconds
    const intervalId = setInterval(() => {
      
      // Update the heart rate using the old value
      setHeartRate((prevRate) => getSimulatedData(prevRate));

      // Update status based on the new heart rate
      setHeartRate(currentRate => {
        if (currentRate > 95) {
          setStatus('Warning: High HR');
        } else if (currentRate < 65) {
          setStatus('Monitoring: Low HR');
        } else {
          setStatus('Stable');
        }
        return currentRate;
      });

    }, 2000); // 2000ms = 2 seconds

    // Cleanup function: This stops the timer when the component is removed
    return () => clearInterval(intervalId);

  }, []); // The empty array [] means this effect runs only ONCE

  // Determine the status class for styling
  const statusClass = status.includes('Warning') ? 'status-warning' : 'status-stable';

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Live Heart Monitor</h1>
        <div className={`status-badge ${statusClass}`}>
          {status}
        </div>
      </header>

      <div className="metrics-grid">
        <MetricCard title="Heart Rate" value={heartRate} unit="BPM" />
        <MetricCard title="Blood Pressure" value={bloodPressure} unit="mmHg" />
        <MetricCard title="Oxygen Sat." value={98} unit="%" />
      </div>

      <div className="info-panel">
        <p>This is a **simulation**. Data is being randomly generated every 2 seconds. In a real application, this data would come from a secure API connected to a medical device.</p>
      </div>
    </div>
  );
}

export default Dashboard;