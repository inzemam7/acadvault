import React from 'react';
import Card from '../components/Card';

export default function FacultyApproval() {
  const pending = [
    { id: 'REQ-1021', student: 'A. Sharma', item: 'Paper Publication', submitted: '2025-09-11' },
    { id: 'REQ-1022', student: 'M. Khan', item: 'Hackathon Winner', submitted: '2025-09-12' },
    { id: 'REQ-1023', student: 'S. Patel', item: 'Internship Certificate', submitted: '2025-09-12' },
  ];

  return (
    <Card title="Pending Approvals">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2 pr-4">Request ID</th>
              <th className="py-2 pr-4">Student</th>
              <th className="py-2 pr-4">Item</th>
              <th className="py-2 pr-4">Submitted</th>
              <th className="py-2 pr-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pending.map(p => (
              <tr key={p.id} className="border-t">
                <td className="py-2 pr-4">{p.id}</td>
                <td className="py-2 pr-4">{p.student}</td>
                <td className="py-2 pr-4">{p.item}</td>
                <td className="py-2 pr-4">{p.submitted}</td>
                <td className="py-2 pr-4 space-x-2">
                  <button className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">Approve</button>
                  <button className="px-2 py-1 text-xs rounded bg-red-100 text-red-700">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
} 