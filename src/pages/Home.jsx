import React from 'react';
import Card from '../components/Card';

const features = [
  { title: 'Unified Profile', desc: 'Centralized academic records and achievements.' },
  { title: 'Smart Approvals', desc: 'Streamlined faculty approval workflows.' },
  { title: 'Showcase Portfolio', desc: 'Present your best projects with ease.' },
  { title: 'Actionable Reports', desc: 'Insights on credits, activities, and more.' },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-8 bg-gradient-to-r from-uranian to-vanilla shadow">
        <h1 className="text-2xl font-bold text-gray-900">AcadVault</h1>
        <p className="mt-1 text-gray-700">A centralized student profile and achievement management platform.</p>
        <div className="mt-4 flex gap-2">
          <a href="/student-login" className="px-4 py-2 rounded bg-moonstone text-white hover:opacity-90">Get Started</a>
          <a href="/dashboard" className="px-4 py-2 rounded bg-white text-gray-900 shadow hover:bg-gray-50">View Dashboard</a>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map(f => (
          <div key={f.title} className="card">
            <h3 className="font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>

      <Card title="Quick Tips">
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>Use the sidebar to switch between sections.</li>
          <li>Dashboard shows stats; Reports has chart placeholders.</li>
          <li>Portfolio includes example projects with tags.</li>
        </ul>
      </Card>
    </div>
  );
} 