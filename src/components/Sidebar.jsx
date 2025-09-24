import React from 'react';

const Icon = ({ name }) => {
  const common = "w-5 h-5 mr-2";
  switch (name) {
    case 'home':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M11.47 3.84a.75.75 0 01 1.06 0l8.69 8.69a.75.75 0 11-1.06 1.06l-.4-.4V20.5A2.25 2.25 0 0117.5 22.75h-2.25a.75.75 0 01-.75-.75V17.25a.75.75 0 00-.75-.75H10.5a.75.75 0 00-.75.75V22a.75.75 0 01-.75.75H6.75A2.25 2.25 0 014.5 20.5v-7.31l-.4.4a.75.75 0 01-1.06-1.06l8.69-8.69z"/></svg>);
    case 'login':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M11 3a1 1 0 011-1h6a3 3 0 013 3v14a3 3 0 01-3 3h-6a1 1 0 110-2h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1z"/><path d="M3.293 11.293a1 1 0 011.414 0L8 14.586V13a1 1 0 112 0v4a1 1 0 01-1 1H5a1 1 0 110-2h1.586l-3.293-3.293a1 1 0 010-1.414z"/></svg>);
    case 'dashboard':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v12h-8V3zm0 14h8v4h-8v-4z"/></svg>);
    case 'activity':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M3 12h3l3 7 4-14 3 7h5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>);
    case 'approval':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M9 12l2 2 4-4 5 5v3a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h9"/></svg>);
    case 'portfolio':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M10 3a2 2 0 00-2 2v1H6a3 3 0 00-3 3v8a3 3 0 003 3h12a3 3 0 003-3V9a3 3 0 00-3-3h-2V5a2 2 0 00-2-2h-4zm6 5H8V5a1 1 0 011-1h4a1 1 0 011 1v3z"/></svg>);
    case 'reports':
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={common}><path d="M4 4h16v2H4V4zm0 6h10v2H4v-2zm0 6h16v2H4v-2z"/></svg>);
    default:
      return null;
  }
};

export default function Sidebar({ open, items, onNavigate, activePath }) {
  return (
    <aside className={`bg-white/90 backdrop-blur border-r border-gray-200 h-full w-64 flex-shrink-0 transition-transform duration-200 ease-in-out md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'} md:block fixed md:static z-20`}>
      <div className="h-14 flex items-center px-4 border-b text-gray-600">Navigation</div>
      <nav className="p-2 space-y-1">
        {items.map(item => {
          const isActive = activePath === item.path;
          const iconName =
            item.label === 'Home' ? 'home' :
            item.label.includes('Login') ? 'login' :
            item.label === 'Dashboard' ? 'dashboard' :
            item.label === 'Activity Tracker' ? 'activity' :
            item.label.includes('Approval') ? 'approval' :
            item.label === 'Portfolio' ? 'portfolio' :
            item.label === 'Reports' ? 'reports' : 'home';
          return (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => { e.preventDefault(); onNavigate(item.path); }}
              className={`flex items-center px-3 py-2 rounded transition-colors ${isActive ? 'bg-uranian text-gray-900' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <Icon name={iconName} />
              {item.label}
            </a>
          );
        })}
      </nav>
      <div className="mt-auto p-3 hidden md:block">
        <div className="text-xs text-gray-500">Theme</div>
        <div className="mt-2 h-2 w-full rounded bg-gradient-to-r from-moonstone via-vanilla to-tangerine" />
      </div>
    </aside>
  );
} 