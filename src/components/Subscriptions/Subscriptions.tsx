import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { StorageService } from '../../utils/storage';

const Subscriptions: React.FC = () => {
  const { user } = useAuth();
  const users = StorageService.getUsers().filter((u) => user?.role === 'admin' || u.id === user?.id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Subscriptions</h1>
      <table className="w-full rounded-lg border border-gray-200 bg-white text-left">
        <thead className="bg-gray-50 text-sm text-gray-600">
          <tr>{['Name', 'Role', 'Plan', 'Expires', 'Status'].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((u) => {
            const expired = new Date(u.planExpiry) < new Date();
            return (
              <tr key={u.id}>
                <td className="px-4 py-3 font-medium text-gray-900">{u.name}</td>
                <td className="px-4 py-3 capitalize text-gray-700">{u.role}</td>
                <td className="px-4 py-3 text-gray-700">{u.planType}</td>
                <td className="px-4 py-3 text-gray-700">{new Date(u.planExpiry).toLocaleDateString()}</td>
                <td className={`px-4 py-3 font-medium ${expired ? 'text-red-700' : 'text-green-700'}`}>{expired ? 'Expired' : 'Active'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Subscriptions;
