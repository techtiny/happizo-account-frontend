import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import ProjectsPage from './pages/ProjectsPage';
import ExpensePage from './pages/ExpensePage';
import FundTransferPage from './pages/FundTransferPage';

const PAGE_META = {
  '/':                      { title: 'Dashboard',    subtitle: 'Portfolio overview & financials' },
  '/projects':              { title: 'Projects',     subtitle: 'Budget, expenses & profit tracker' },
  '/transfers':             { title: 'Fund Transfer', subtitle: 'B2B inter-project fund movement' },
  '/expenses/material':     { title: 'Material',     subtitle: 'Material expense ledger' },
  '/expenses/labour':       { title: 'Labour',       subtitle: 'Labour expense ledger' },
  '/expenses/subcontract':  { title: 'Sub-Contract', subtitle: 'Sub-contractor expense ledger' },
  '/expenses/consultants':  { title: 'Consultants',  subtitle: 'Consultant expense ledger' },
  '/expenses/miscellaneous':{ title: 'Miscellaneous',subtitle: 'Miscellaneous expense ledger' },
};

function AppLayout({ path, children }) {
  const meta = PAGE_META[path] || { title: 'Happizo', subtitle: '' };
  return (
    <>
      <Header title={meta.title} subtitle={meta.subtitle} />
      <div className="page-content">{children}</div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/"                       element={<AppLayout path="/"><Dashboard /></AppLayout>} />
            <Route path="/projects"               element={<AppLayout path="/projects"><ProjectsPage /></AppLayout>} />
            <Route path="/transfers"          element={<AppLayout path="/transfers"><FundTransferPage /></AppLayout>} />
            <Route path="/expenses/material"      element={<AppLayout path="/expenses/material"><ExpensePage category="material" /></AppLayout>} />
            <Route path="/expenses/labour"        element={<AppLayout path="/expenses/labour"><ExpensePage category="labour" /></AppLayout>} />
            <Route path="/expenses/subcontract"   element={<AppLayout path="/expenses/subcontract"><ExpensePage category="subcontract" /></AppLayout>} />
            <Route path="/expenses/consultants"   element={<AppLayout path="/expenses/consultants"><ExpensePage category="consultants" /></AppLayout>} />
            <Route path="/expenses/miscellaneous" element={<AppLayout path="/expenses/miscellaneous"><ExpensePage category="miscellaneous" /></AppLayout>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
