import React from 'react';
import Card from '../components/Card';

export default function StudentLogin() {
  return (
    <div className="max-w-md">
      <Card title="Student Login">
        <form className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input className="w-full border rounded px-3 py-2" placeholder="student@university.edu" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input type="password" className="w-full border rounded px-3 py-2" placeholder="••••••••" />
          </div>
          <button type="button" className="w-full py-2 rounded bg-moonstone text-white hover:opacity-90">Login</button>
        </form>
      </Card>
    </div>
  );
} 