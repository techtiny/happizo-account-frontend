import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FolderKanban, Wallet,
  Package, Users, Wrench, Briefcase, MoreHorizontal, ArrowRightLeft
} from 'lucide-react';

const mainItems = [
  { to: '/',           label: 'Dashboard',     icon: LayoutDashboard, exact: true },
  { to: '/projects',   label: 'Projects',      icon: FolderKanban },
  { to: '/transfers',  label: 'Fund Transfer',  icon: ArrowRightLeft },
];

const expenseItems = [
  { to: '/expenses/material',      label: 'Material',      icon: Package,         color: '#10b981' },
  { to: '/expenses/labour',        label: 'Labour',        icon: Users,           color: '#3b82f6' },
  { to: '/expenses/subcontract',   label: 'Sub-Contract',  icon: Wrench,          color: '#8b5cf6' },
  { to: '/expenses/consultants',   label: 'Consultants',   icon: Briefcase,       color: '#f59e0b' },
  { to: '/expenses/miscellaneous', label: 'Miscellaneous', icon: MoreHorizontal,  color: '#64748b' },
];

function NavItem({ to, label, icon: Icon, exact, accentColor }) {
  return (
    <NavLink
      to={to}
      end={exact}
      style={({ isActive }) => ({
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '9px 12px', borderRadius: 8, marginBottom: 2,
        color: isActive ? 'white' : '#c7d2fe',
        background: isActive ? 'rgba(99,102,241,0.25)' : 'transparent',
        textDecoration: 'none', fontSize: 13,
        fontWeight: isActive ? 600 : 400,
        transition: 'all 0.15s',
        borderLeft: isActive ? `3px solid ${accentColor || '#6366f1'}` : '3px solid transparent',
      })}
    >
      <Icon size={16} />
      {label}
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <aside style={{ width: 228, background: '#1e1b4b', display: 'flex', flexDirection: 'column', flexShrink: 0, height: '100vh' }}>
      {/* Logo */}
      <div style={{ padding: '22px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Wallet size={16} color="white" />
          </div>
          <div>
            <div style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>Happizo</div>
            <div style={{ color: '#a5b4fc', fontSize: 11 }}>Project Tracker</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '14px 10px', overflowY: 'auto' }}>
        {/* Main */}
        <div style={{ fontSize: 10, fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 8px', marginBottom: 6 }}>
          Main
        </div>
        {mainItems.map(item => <NavItem key={item.to} {...item} />)}

        {/* Expenses */}
        <div style={{ fontSize: 10, fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 8px', marginTop: 20, marginBottom: 6 }}>
          Expenses
        </div>
        {expenseItems.map(item => <NavItem key={item.to} {...item} accentColor={item.color} />)}
      </nav>

      <div style={{ padding: '14px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ fontSize: 11, color: '#6366f1' }}>Happizo © 2026</div>
      </div>
    </aside>
  );
}
