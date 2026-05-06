import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, subtitle, icon: Icon, gradient, trend, trendValue }) {
  return (
    <div className="card" style={{
      padding: 20,
      background: gradient || 'white',
      color: gradient ? 'white' : 'inherit',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {gradient && (
        <div style={{
          position: 'absolute', top: -20, right: -20, width: 100, height: 100,
          borderRadius: '50%', background: 'rgba(255,255,255,0.1)'
        }} />
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: gradient ? 'rgba(255,255,255,0.2)' : 'rgba(99,102,241,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Icon size={20} color={gradient ? 'white' : '#6366f1'} />
        </div>
        {trend && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 3,
            fontSize: 12, fontWeight: 500,
            color: gradient ? 'rgba(255,255,255,0.8)' : (trend === 'up' ? '#10b981' : '#ef4444')
          }}>
            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trendValue}
          </div>
        )}
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, opacity: gradient ? 0.85 : 1, color: gradient ? 'rgba(255,255,255,0.85)' : '#64748b', marginBottom: 4 }}>
        {title}
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.5px' }}>
        {value}
      </div>
      {subtitle && (
        <div style={{ fontSize: 12, marginTop: 6, opacity: gradient ? 0.75 : 1, color: gradient ? 'rgba(255,255,255,0.75)' : '#94a3b8' }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}
