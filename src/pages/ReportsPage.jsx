import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { dashboardApi, formatCurrency } from '../api/api';

const COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899'];

export default function ReportsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.getStats()
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading reports...</div>;
  if (!stats) return <div className="loading">No data available</div>;

  const utilizationPct = stats.totalReceived > 0 ? ((stats.totalUtilised / stats.totalReceived) * 100).toFixed(1) : 0;
  const balancePct = stats.totalReceived > 0 ? ((stats.totalBalance / stats.totalReceived) * 100).toFixed(1) : 0;

  const summaryData = [
    { name: 'Received', value: stats.totalReceived, color: '#6366f1' },
    { name: 'Utilised', value: stats.totalUtilised, color: '#10b981' },
    { name: 'Balance', value: stats.totalBalance, color: '#f59e0b' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Financial Reports</h2>
          <p className="page-subtitle">Fund flow analysis and utilization insights</p>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>Utilization Rate</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#10b981' }}>{utilizationPct}%</div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>of total received funds</div>
          <div style={{ marginTop: 12, background: '#f1f5f9', borderRadius: 100, height: 8 }}>
            <div style={{ width: `${utilizationPct}%`, background: '#10b981', borderRadius: 100, height: '100%' }} />
          </div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>Balance Rate</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#f59e0b' }}>{balancePct}%</div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>still available</div>
          <div style={{ marginTop: 12, background: '#f1f5f9', borderRadius: 100, height: 8 }}>
            <div style={{ width: `${balancePct}%`, background: '#f59e0b', borderRadius: 100, height: '100%' }} />
          </div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>Total Corpus</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#6366f1' }}>{formatCurrency(stats.totalReceived)}</div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>across {stats.totalReceipts} receipts from {stats.totalClients} clients</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        {/* Fund Summary Bar */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Fund Summary Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={summaryData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 13 }} />
              <YAxis tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11 }} />
              <Tooltip formatter={v => [formatCurrency(v), 'Amount']} contentStyle={{ borderRadius: 8, fontSize: 13 }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {summaryData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Project Utilization */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Project-wise Fund Usage</h3>
          {stats.projectUtilization?.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.projectUtilization} layout="vertical" margin={{ top: 5, right: 20, left: 80, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} />
                <Tooltip formatter={v => [formatCurrency(v), 'Utilised']} contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                <Bar dataKey="amount" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="loading" style={{ height: 250 }}>No data</div>
          )}
        </div>
      </div>

      {/* Category + Vendors */}
      <div className="grid grid-2">
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Expenditure by Category</h3>
          {stats.categoryBreakdown?.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats.categoryBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={40} paddingAngle={3}>
                  {stats.categoryBreakdown.map((e, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={v => [formatCurrency(v), 'Amount']} contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="loading" style={{ height: 220 }}>No data</div>
          )}
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Top Vendor Payments</h3>
          {stats.topVendors?.map((v, i) => {
            const maxAmt = stats.topVendors[0]?.amount || 1;
            const pct = ((v.amount / maxAmt) * 100).toFixed(0);
            return (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{i + 1}. {v.name}</span>
                  <span style={{ fontSize: 13, color: COLORS[i], fontWeight: 600 }}>{formatCurrency(v.amount)}</span>
                </div>
                <div style={{ background: '#f1f5f9', borderRadius: 100, height: 6 }}>
                  <div style={{ width: `${pct}%`, background: COLORS[i % COLORS.length], borderRadius: 100, height: '100%' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
