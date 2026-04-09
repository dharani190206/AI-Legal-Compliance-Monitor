'use client';
export default function ActionsPage() {
  return (
    <div>
      <h2>Compliance Actions</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Action Required</th><th>Department</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td>Initiate customer KYC refresh campaign</td><td>Finance</td><td><span className="badge high">Pending</span></td></tr>
            <tr><td>Update accounting system to support new B2B e-invoicing</td><td>IT / Accounts</td><td><span className="badge medium">In Progress</span></td></tr>
            <tr><td>Submit Director forms (DIR-3)</td><td>Legal</td><td><span className="badge low">Completed</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
