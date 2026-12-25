import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { StorageService } from '../../utils/storage';
import type { Attendance } from '../../types';

const STATUSES: Attendance['status'][] = ['present', 'late', 'absent'];
const ACTIVE = { present: 'bg-green-600 text-white', late: 'bg-amber-500 text-white', absent: 'bg-red-600 text-white' };

const AttendanceTracker: React.FC = () => {
  const { user } = useAuth();
  const classes = StorageService.getClasses();
  const [classId, setClassId] = useState(classes[0]?.id ?? '');
  const [records, setRecords] = useState(StorageService.getAttendance());
  const selected = classes.find((c) => c.id === classId);
  const students = StorageService.getStudents().filter((s) => s.batch === selected?.batch);
  const canEdit = user?.role !== 'student';

  const mark = (studentId: string, status: Attendance['status']) => {
    if (!selected) return;
    const others = records.filter((r) => !(r.classId === classId && r.studentId === studentId));
    const next = [...others, { id: `${classId}-${studentId}`, classId, studentId, date: selected.date, status, markedBy: user?.name ?? '' }];
    setRecords(next);
    StorageService.setAttendance(next);
  };

  const statusOf = (studentId: string) => records.find((r) => r.classId === classId && r.studentId === studentId)?.status;
  const attended = students.filter((s) => ['present', 'late'].includes(statusOf(s.id) ?? '')).length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
      <label className="block max-w-md text-sm font-medium text-gray-700">
        Class
        <select className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" value={classId} onChange={(e) => setClassId(e.target.value)}>
          {classes.map((c) => <option key={c.id} value={c.id}>{c.title} ({c.batch}, {c.date})</option>)}
        </select>
      </label>
      <p className="text-gray-600">{attended} of {students.length} students attended</p>
      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
        {students.map((s) => (
          <li key={s.id} className="flex items-center justify-between px-4 py-3">
            <span className="font-medium text-gray-900">{s.name}</span>
            <span className="flex gap-2">
              {STATUSES.map((status) => (
                <button key={status} disabled={!canEdit} onClick={() => mark(s.id, status)} aria-pressed={statusOf(s.id) === status}
                  className={`rounded-md px-3 py-1.5 text-sm capitalize ${statusOf(s.id) === status ? ACTIVE[status] : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                  {status}
                </button>
              ))}
            </span>
          </li>
        ))}
        {students.length === 0 && <li className="px-4 py-6 text-gray-500">No students in this batch yet.</li>}
      </ul>
    </div>
  );
};

export default AttendanceTracker;
