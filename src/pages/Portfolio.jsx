import React from 'react';
import Card from '../components/Card';

export default function Portfolio() {
  const projects = [
    { id: 1, title: 'AI Coursework Project', desc: 'Built a CNN for image classification.', tags: ['AI', 'ML', 'Python'] },
    { id: 2, title: 'Hackathon App', desc: 'Full-stack app for campus events.', tags: ['React', 'Node', 'MongoDB'] },
    { id: 3, title: 'Robotics Bot', desc: 'Line follower robot using Arduino.', tags: ['Arduino', 'C++'] },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map(p => (
        <div key={p.id} className="card">
          <h3 className="font-semibold mb-1">{p.title}</h3>
          <p className="text-sm text-gray-600">{p.desc}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.tags.map(t => (
              <span key={t} className="px-2 py-0.5 rounded-full bg-uranian text-gray-900 text-xs">{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
} 