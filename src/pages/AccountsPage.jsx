import React, { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { receiptsApi, formatCurrency, formatDate } from '../api/api';

const STATUS_BADGE = {
  ACTIVE: 'badge-success',
  FULLY_UTILIZED: 'badge-warning',
  CLOSED: 'badge-secondary',
};

export default function AccountsPage() {
  const [receipts, setReceipts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    receiptsApi.getAll()
      .then(res => setReceipts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = receipts.filter(r =>
    (r.client?.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (r.receiptId || '').toLowerCase().includes(search.toLowerCase()) ||
    (r.project?.name || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalReceived = receipts.reduce((s, r) => s + (r.netAmount || 0), 0);
  const totalBalance = receipts.reduce((s, r) => s + (r.balance || 0), 0);
  const totalUtilised = receipts.reduce((s, r) => s + (r.totalUtilised || 0), 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Accounts / Receipts</h2>
          <p className="page-subtitle">Fund receipt ledger — all client payments</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={16} /> Add Receipt
        </button>
      </div>

      {/* Summary Bar */}
      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Received', value: formatCurrency(totalReceived), color: '#6366f1' },
          { label: 'Total Utilised', value: formatCurrency(totalUtilised), color: '#10b981' },
          { label: 'Total Balance', value: formatCurrency(totalBalance), color: '#f59e0b' },
        ].map(item => (
          <div key={item.label} className="card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 4, height: 40, borderRadius: 2, background: item.color }} />
            <div>
              <div style={{ fontSize: 12, color: '#64748b' }}>{item.label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: item.color }}>{item.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: '6px 12px', flex: 1, maxWidth: 300 }}>
            <Search size={14} color="#94a3b8" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search client, project..."
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 13, width: '100%' }}
            />
          </div>
          <span style={{ fontSize: 13, color: '#64748b' }}>{filtered.length} receipts</span>
        </div>
        <div className="table-container">
          {loading ? (
            <div className="loading">Loading receipts...</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Receipt ID</th>
                  <th>Date</th>
                  <th>Client</th>
                  <th>Project</th>
                  <th>Net Amount</th>
                  <th>Utilised</th>
                  <th>Balance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600, color: '#6366f1', fontFamily: 'monospace', fontSize: 13 }}>{r.receiptId}</td>
                    <td style={{ color: '#64748b', fontSize: 13 }}>{formatDate(r.receiptDate)}</td>
                    <td style={{ fontWeight: 500 }}>{r.client?.name}</td>
                    <td style={{ color: '#64748b' }}>{r.project?.name || '—'}</td>
                    <td style={{ fontWeight: 600 }}>{formatCurrency(r.netAmount)}</td>
                    <td style={{ color: '#10b981', fontWeight: 500 }}>{formatCurrency(r.totalUtilised)}</td>
                    <td style={{ fontWeight: 600, color: r.balance > 0 ? '#f59e0b' : '#94a3b8' }}>{formatCurrency(r.balance)}</td>
                    <td>
                      <span className={`badge ${STATUS_BADGE[r.status] || 'badge-secondary'}`}>
                        {r.status?.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} style={{ textAlign: 'center', padding: 32, color: '#94a3b8' }}>No receipts found</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
