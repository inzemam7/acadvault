import React from 'react';
import Card from '../components/Card';

export default function AdminLogin() {
  return (
    <div className="max-w-md">
      <Card title="Admin Login">
        <form className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Username</label>
            <input className="w-full border rounded px-3 py-2" placeholder="admin" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input type="password" className="w-full border rounded px-3 py-2" placeholder="••••••••" />
          </div>
          <button type="button" className="w-full py-2 rounded bg-tangerine text-white hover:opacity-90">Login</button>
        </form>
        <p className="mt-3 text-xs text-gray-500">For demo only. No authentication implemented.</p>
      </Card>
    </div>
  );
} 