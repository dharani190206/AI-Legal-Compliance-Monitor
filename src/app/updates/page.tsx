'use client';
export default function UpdatesPage() {
  return (
    <div>
      <h2>Legal Updates</h2>
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <input placeholder="Search updates..." style={{ padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px', flex: 1 }} />
        <select style={{ padding: '8px' }}><option>All Categories</option><option>Banking</option><option>Tax</option></select>
        <select style={{ padding: '8px' }}><option>All Risks</option><option>High</option><option>Medium</option></select>
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Category</th><th>Risk Level</th><th>Date</th></tr>
          </thead>
          <tbody>
            <tr><td>RBI mandates strict KYC updatation for all private banks</td><td>Banking</td><td><span className="badge high">High</span></td><td>2024-04-09</td></tr>
            <tr><td>GST e-invoicing mandatory for B2B</td><td>Tax</td><td><span className="badge high">High</span></td><td>2024-04-08</td></tr>
            <tr><td>MCA new director KYC forms</td><td>Corporate</td><td><span className="badge medium">Medium</span></td><td>2024-04-07</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
