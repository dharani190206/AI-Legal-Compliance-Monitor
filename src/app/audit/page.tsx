'use client';
export default function AuditPage() {
  return (
    <div>
      <h2>Audit Logs</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Timestamp</th><th>Event</th><th>System</th></tr>
          </thead>
          <tbody>
            <tr><td>2024-04-09 10:15:22</td><td>Ingested Legal Update: RBI KYC Mandate</td><td>Pipeline Agent</td></tr>
            <tr><td>2024-04-09 10:15:25</td><td>AI Processed Risk Level: High</td><td>OpenRouter - LLaMa3</td></tr>
            <tr><td>2024-04-09 10:15:30</td><td>Notification Sent: High Risk Alert</td><td>Alert Manager</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
