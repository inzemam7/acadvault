import React from 'react';
import Card from '../components/Card';

export default function ActivityTracker() {
  const activities = [
    { id: 1, title: 'Joined Robotics Club', date: '2025-08-21', tag: 'Club' },
    { id: 2, title: 'Attended AI Workshop', date: '2025-09-02', tag: 'Workshop' },
    { id: 3, title: 'Volunteered at TechFest', date: '2025-09-10', tag: 'Volunteer' },
  ];

  return (
    <div className="space-y-4">
      <Card title="Filters">
        <div className="flex flex-wrap gap-2">
          {['All', 'Club', 'Workshop', 'Volunteer'].map(f => (
            <button key={f} className="px-3 py-1.5 rounded-full border text-sm hover:bg-gray-50">{f}</button>
          ))}
        </div>
      </Card>

      <Card title="Timeline">
        <ol className="relative border-l ml-2 pl-4">
          {activities.map(a => (
            <li key={a.id} className="mb-6">
              <span className="absolute -left-1.5 w-3 h-3 bg-moonstone rounded-full" />
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{a.title}</h4>
                <span className="text-xs text-gray-500">{a.date}</span>
              </div>
              <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded bg-uranian text-gray-900">{a.tag}</span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
} 