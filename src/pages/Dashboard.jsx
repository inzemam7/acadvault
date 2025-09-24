import React from 'react';
import Card from '../components/Card';

export default function Dashboard() {
  const stats = [
    { label: 'Total Credits', value: '98', color: 'from-moonstone to-uranian' },
    { label: 'Achievements', value: '12', color: 'from-tangerine to-vanilla' },
    { label: 'Pending Approvals', value: '3', color: 'from-vanilla to-uranian' },
    { label: 'Portfolio Items', value: '18', color: 'from-moonstone to-tangerine' },
  ];
  const recent = [
    { id: 1, title: 'Hackathon Winner', type: 'Achievement', date: '2025-09-12', status: 'Approved' },
    { id: 2, title: 'AI Coursework Project', type: 'Portfolio', date: '2025-09-08', status: 'Published' },
    { id: 3, title: 'Club Event Participation', type: 'Activity', date: '2025-09-05', status: 'Pending' },
  ];

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className={`rounded-xl p-4 text-white shadow bg-gradient-to-r ${s.color}`}>
            <div className="text-sm opacity-90">{s.label}</div>
            <div className="text-3xl font-bold">{s.value}</div>
          </div>
        ))}
      </div>

      <Card title="Recent Activity">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600">
                <th className="py-2 pr-4">Title</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(r => (
                <tr key={r.id} className="border-t">
                  <td className="py-2 pr-4">{r.title}</td>
                  <td className="py-2 pr-4">{r.type}</td>
                  <td className="py-2 pr-4">{r.date}</td>
                  <td className="py-2 pr-4">
                    <span className={`px-2 py-0.5 rounded text-xs ${r.status === 'Approved' ? 'bg-green-100 text-green-700' : r.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
} 