import React from 'react';
import { Bell, Search } from 'lucide-react';

export default function Header({ title, subtitle }) {
  return (
    <header style={{
      height: 64,
      background: 'white',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      flexShrink: 0,
    }}>
      <div>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 12, color: '#64748b', marginTop: 1 }}>{subtitle}</p>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#f8fafc', border: '1px solid #e2e8f0',
          borderRadius: 8, padding: '6px 12px',
        }}>
          <Search size={14} color="#94a3b8" />
          <input
            placeholder="Search..."
            style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 13, color: '#0f172a', width: 180 }}
          />
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 8, border: '1px solid #e2e8f0',
          background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Bell size={16} color="#64748b" />
        </button>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: 13, fontWeight: 700, cursor: 'pointer'
        }}>
          H
        </div>
      </div>
    </header>
  );
}
