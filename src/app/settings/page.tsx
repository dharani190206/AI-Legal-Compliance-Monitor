'use client';
export default function SettingsPage() {
  return (
    <div>
      <h2>System Settings</h2>
      <div className="summary-cards">
        <div className="card">
          <h3>Services Status</h3>
          <p style={{fontSize: '16px', marginTop: '10px'}}>✅ Firebase DB: Connected</p>
          <p style={{fontSize: '16px'}}>✅ OpenRouter AI: Connected</p>
          <p style={{fontSize: '16px'}}>✅ RSS Cron: Active (Hourly)</p>
        </div>
        <div className="card">
          <h3>Controls</h3>
          <button className="btn btn-primary" style={{marginTop: '10px', width: '100%'}}>Trigger Manual Fetch</button>
          <button className="btn btn-danger" style={{marginTop: '10px', width: '100%'}}>Clear Demo Data</button>
        </div>
      </div>
    </div>
  );
}
