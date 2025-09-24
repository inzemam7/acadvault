import React from 'react';

export default function Navbar({ isLoggedIn, onToggleSidebar }) {
  return (
    <div className="flex items-center justify-between h-14 px-4 bg-gradient-to-r from-moonstone to-uranian text-white shadow">
      <button
        className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded hover:bg-white/10"
        onClick={onToggleSidebar}
        aria-label="Toggle Sidebar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>
      <div className="text-lg font-semibold tracking-wide drop-shadow">AcadVault</div>
      <button className="px-3 py-1.5 rounded bg-vanilla text-gray-900 hover:bg-vanilla/90 shadow">
        {isLoggedIn ? 'Profile' : 'Login'}
      </button>
    </div>
  );
} 