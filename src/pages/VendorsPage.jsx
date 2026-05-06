import React, { useEffect, useState } from 'react';
import { Plus, Building2 } from 'lucide-react';
import { vendorsApi } from '../api/api';

const CATEGORY_COLORS = {
  LABOUR: '#3b82f6',
  MATERIAL: '#10b981',
  SUBCONTRACTOR: '#8b5cf6',
  OVERHEAD: '#f59e0b',
};

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', category: 'LABOUR', phone: '', email: '' });

  useEffect(() => {
    vendorsApi.getAll()
      .then(res => setVendors(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await vendorsApi.create(form);
    const res = await vendorsApi.getAll();
    setVendors(res.data);
    setForm({ name: '', category: 'LABOUR', phone: '', email: '' });
    setShowForm(false);
  };

  const grouped = vendors.reduce((acc, v) => {
    const cat = v.category || 'Other';
    acc[cat] = acc[cat] || [];
    acc[cat].push(v);
    return acc;
  }, {});

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Vendors</h2>
          <p className="page-subtitle">{vendors.length} vendors registered</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} /> Add Vendor
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>New Vendor</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Vendor Name</label>
              <input className="form-control" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                <option>LABOUR</option>
                <option>MATERIAL</option>
                <option>SUBCONTRACTOR</option>
                <option>OVERHEAD</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-control" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary">Save Vendor</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading vendors...</div>
      ) : (
        Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: CATEGORY_COLORS[cat] || '#6366f1' }} />
              <h3 style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>{cat}</h3>
              <span style={{ fontSize: 12, color: '#94a3b8' }}>({items.length})</span>
            </div>
            <div className="grid grid-4">
              {items.map(v => (
                <div key={v.id} className="card" style={{ padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: `${CATEGORY_COLORS[v.category] || '#6366f1'}18`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <Building2 size={16} color={CATEGORY_COLORS[v.category] || '#6366f1'} />
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{v.name}</div>
                  </div>
                  {v.phone && <div style={{ fontSize: 12, color: '#64748b' }}>📞 {v.phone}</div>}
                  {v.email && <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>✉ {v.email}</div>}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
