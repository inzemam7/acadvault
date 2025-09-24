import React from 'react';
import Card from '../components/Card';

export default function Reports() {
  const rows = [
    { id: 1, metric: 'Credits', value: 98 },
    { id: 2, metric: 'Achievements', value: 12 },
    { id: 3, metric: 'Activities', value: 27 },
  ];

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card h-40 flex items-center justify-center bg-gradient-to-br from-vanilla to-uranian/60">
          <span className="text-sm text-gray-700">Chart Placeholder A</span>
        </div>
        <div className="card h-40 flex items-center justify-center bg-gradient-to-br from-moonstone/60 to-tangerine/60">
          <span className="text-sm text-gray-700">Chart Placeholder B</span>
        </div>
        <div className="card h-40 flex items-center justify-center bg-gradient-to-br from-uranian/60 to-moonstone/60">
          <span className="text-sm text-gray-700">Chart Placeholder C</span>
        </div>
      </div>

      <Card title="Summary">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2 pr-4">Metric</th>
              <th className="py-2 pr-4">Value</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-t">
                <td className="py-2 pr-4">{r.metric}</td>
                <td className="py-2 pr-4">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
} 