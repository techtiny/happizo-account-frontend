import React, { useEffect, useState } from 'react';
import { Plus, User } from 'lucide-react';
import { clientsApi } from '../api/api';

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', contactPerson: '', phone: '', email: '' });

  useEffect(() => {
    clientsApi.getAll()
      .then(res => setClients(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await clientsApi.create(form);
    const res = await clientsApi.getAll();
    setClients(res.data);
    setForm({ name: '', contactPerson: '', phone: '', email: '' });
    setShowForm(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Clients</h2>
          <p className="page-subtitle">{clients.length} clients registered</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} /> Add Client
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>New Client</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { key: 'name', label: 'Client Name', required: true },
              { key: 'contactPerson', label: 'Contact Person' },
              { key: 'phone', label: 'Phone' },
              { key: 'email', label: 'Email', type: 'email' },
            ].map(({ key, label, required, type }) => (
              <div key={key} className="form-group">
                <label className="form-label">{label}</label>
                <input
                  className="form-control"
                  type={type || 'text'}
                  value={form[key]}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  required={required}
                />
              </div>
            ))}
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary">Save Client</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading clients...</div>
      ) : (
        <div className="grid grid-4">
          {clients.map(c => (
            <div key={c.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 700, fontSize: 16,
                }}>
                  {c.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
                  {c.contactPerson && c.contactPerson !== c.name && (
                    <div style={{ fontSize: 12, color: '#64748b' }}>{c.contactPerson}</div>
                  )}
                </div>
              </div>
              {c.phone && (
                <div style={{ fontSize: 12, color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <User size={12} /> {c.phone}
                </div>
              )}
              {c.email && (
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{c.email}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
