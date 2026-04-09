'use client';

import { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [loading, setLoading] = useState(false);

  const handleManualTrigger = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ingest', { method: 'POST' });
      const data = await res.json();
      alert("Pipeline run complete: " + data.message);
    } catch (error) {
      alert("Error running pipeline");
    }
    setLoading(false);
  };

  const chartData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [{
      data: [2, 5, 12],
      backgroundColor: ['#FF3B30', '#8E8E93', '#34C759'],
    }]
  };

  return (
    <div>
      <div className="alert-banner">
        <span>🚨 High Risk Legal Update Detected: GST Return deadlines have changed. Check actions.</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{margin: 0}}>System Overview</h2>
        <button className="btn btn-primary" onClick={handleManualTrigger} disabled={loading}>
          {loading ? 'Processing Pipeline...' : 'Run Data Pipeline'}
        </button>
      </div>

      <div className="summary-cards animate-fade-in-up delay-100">
        <div className="card">
          <h3>Total Updates</h3>
          <p>19</p>
        </div>
        <div className="card">
          <h3>High Risk</h3>
          <p className="text-high">2</p>
        </div>
        <div className="card">
          <h3>Medium Risk</h3>
          <p className="text-medium">5</p>
        </div>
        <div className="card">
          <h3>Low Risk</h3>
          <p className="text-low">12</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <div className="card animate-fade-in-up delay-200" style={{ flex: '1 1 300px' }}>
          <h3>Risk Distribution</h3>
          <div style={{ width: '100%', maxWidth: '280px', margin: '20px auto' }}>
            <Pie data={chartData} options={{ border: { width: 0 }, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>

        <div className="card animate-fade-in-up delay-300" style={{ flex: '2 1 500px' }}>
          <h3>Recent Updates</h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Risk</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>RBI KYC Mandate 2026</td>
                  <td>Banking</td>
                  <td><span className="badge high">High</span></td>
                </tr>
                <tr>
                  <td>GST e-invoicing changes</td>
                  <td>Tax</td>
                  <td><span className="badge high">High</span></td>
                </tr>
                <tr>
                  <td>Data Protection Appoint DPO</td>
                  <td>IT</td>
                  <td><span className="badge medium">Medium</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
