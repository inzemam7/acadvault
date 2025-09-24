import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ActivityTracker from './pages/ActivityTracker';
import FacultyApproval from './pages/FacultyApproval';
import Portfolio from './pages/Portfolio';
import Reports from './pages/Reports';
import StudentLogin from './pages/StudentLogin';
import AdminLogin from './pages/AdminLogin';

const sidebarItems = [
  { path: '/', label: 'Home' },
  { path: '/student-login', label: 'Student Login' },
  { path: '/admin-login', label: 'Admin Login' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/activity-tracker', label: 'Activity Tracker' },
  { path: '/faculty-approval', label: 'Faculty Approval Panel' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/reports', label: 'Reports' },
];

function Layout() {
  const [isLoggedIn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="h-full flex flex-col">
      <Navbar isLoggedIn={isLoggedIn} onToggleSidebar={() => setSidebarOpen(v => !v)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar open={sidebarOpen} items={sidebarItems} activePath={location.pathname} onNavigate={handleNavigate} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-powder/60">
          <div className="max-w-6xl mx-auto space-y-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/student-login" element={<StudentLogin />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/activity-tracker" element={<ActivityTracker />} />
              <Route path="/faculty-approval" element={<FacultyApproval />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
