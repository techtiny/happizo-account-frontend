import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { transactionsApi, formatCurrency, formatDate } from '../api/api';

const CATEGORY_BADGE = {
  LABOUR: 'badge-info',
  MATERIAL: 'badge-warning',
  SUBCONTRACTOR: 'badge-secondary',
  OVERHEAD: 'badge-danger',
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    transactionsApi.getAll()
      .then(res => setTransactions(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = transactions.filter(t =>
    (t.utilisedProjectName || '').toLowerCase().includes(search.toLowerCase()) ||
    (t.vendor?.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (t.category || '').toLowerCase().includes(search.toLowerCase()) ||
    (t.receipt?.receiptId || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalAmount = filtered.reduce((s, t) => s + (t.amount || 0), 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Fund Transactions</h2>
          <p className="page-subtitle">All fund utilization records across projects</p>
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#ef4444' }}>
          Total: {formatCurrency(totalAmount)}
        </div>
      </div>

      <div className="card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: '6px 12px', flex: 1, maxWidth: 300 }}>
            <Search size={14} color="#94a3b8" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search project, vendor..."
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 13, width: '100%' }}
            />
          </div>
          <span style={{ fontSize: 13, color: '#64748b' }}>{filtered.length} transactions</span>
        </div>
        <div className="table-container">
          {loading ? (
            <div className="loading">Loading transactions...</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>From Receipt</th>
                  <th>Project</th>
                  <th>Vendor</th>
                  <th>Category</th>
                  <th>Payment Mode</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr key={t.id}>
                    <td style={{ color: '#94a3b8', fontSize: 12 }}>{i + 1}</td>
                    <td style={{ color: '#64748b', fontSize: 13 }}>{formatDate(t.utilisationDate)}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#6366f1', fontWeight: 600 }}>{t.receipt?.receiptId}</td>
                    <td style={{ fontWeight: 500 }}>{t.utilisedProjectName}</td>
                    <td style={{ color: '#64748b' }}>{t.vendor?.name || '—'}</td>
                    <td>
                      <span className={`badge ${CATEGORY_BADGE[t.category] || 'badge-secondary'}`}>
                        {t.category}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-secondary">{t.paymentMode}</span>
                    </td>
                    <td style={{ fontWeight: 700, color: '#ef4444' }}>{formatCurrency(t.amount)}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} style={{ textAlign: 'center', padding: 32, color: '#94a3b8' }}>No transactions found</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
