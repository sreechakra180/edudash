import React, { useState } from 'react';
import { StorageService } from '../../utils/storage';
import { Class } from '../../types';
import { Plus, Calendar, Clock, Users, MapPin } from 'lucide-react';
import ClassForm from './ClassForm';

const ClassSchedule: React.FC = () => {
  const [classes, setClasses] = useState<Class[]>(StorageService.getClasses());
  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState<Class | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAddClass = (classData: Omit<Class, 'id'>) => {
    const newClass: Class = {
      ...classData,
      id: Date.now().toString()
    };
    
    const updatedClasses = [...classes, newClass];
    setClasses(updatedClasses);
    StorageService.setClasses(updatedClasses);
    setShowForm(false);
  };

  const handleEditClass = (classData: Omit<Class, 'id'>) => {
    if (!editingClass) return;
    
    const updatedClass: Class = {
      ...editingClass,
      ...classData
    };
    
    const updatedClasses = classes.map(c => 
      c.id === editingClass.id ? updatedClass : c
    );
    
    setClasses(updatedClasses);
    StorageService.setClasses(updatedClasses);
    setEditingClass(null);
    setShowForm(false);
  };

  const handleDeleteClass = (id: string) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      const updatedClasses = classes.filter(c => c.id !== id);
      setClasses(updatedClasses);
      StorageService.setClasses(updatedClasses);
    }
  };

  const openEditForm = (cls: Class) => {
    setEditingClass(cls);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingClass(null);
  };

  // Filter classes by selected date
  const filteredClasses = classes.filter(cls => cls.date === selectedDate);

  // Group classes by time for better display
  const groupedClasses = filteredClasses.reduce((acc, cls) => {
    const timeSlot = cls.time;
    if (!acc[timeSlot]) acc[timeSlot] = [];
    acc[timeSlot].push(cls);
    return acc;
  }, {} as Record<string, Class[]>);

  const timeSlots = Object.keys(groupedClasses).sort();

  const getStatusColor = (status: Class['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (showForm) {
    return (
      <ClassForm
        classData={editingClass}
        onSubmit={editingClass ? handleEditClass : handleAddClass}
        onCancel={closeForm}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Class Schedule</h1>
          <p className="text-gray-600 mt-1">Manage your class schedules and timetable</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Class</span>
        </button>
      </div>

      {/* Date Selector */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <Calendar className="h-5 w-5 text-blue-600" />
          <label className="text-sm font-medium text-gray-700">Select Date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <span className="text-sm text-gray-600">
            {filteredClasses.length} class{filteredClasses.length !== 1 ? 'es' : ''} scheduled
          </span>
        </div>
      </div>

      {/* Schedule View */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {timeSlots.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {timeSlots.map((timeSlot) => (
              <div key={timeSlot} className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-gray-400 mr-2" />
                  <h3 className="text-lg font-medium text-gray-900">{timeSlot}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupedClasses[timeSlot].map((cls) => (
                    <div key={cls.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{cls.title}</h4>
                          <p className="text-sm text-gray-600">{cls.subject}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(cls.status)}`}>
                          {cls.status.charAt(0).toUpperCase() + cls.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <Users className="h-4 w-4 mr-2" />
                          <span>{cls.batch}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>Teacher: {cls.teacher}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span>{cls.duration} minutes</span>
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end space-x-2">
                        <button
                          onClick={() => openEditForm(cls)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteClass(cls.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No classes scheduled</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by scheduling your first class for {new Date(selectedDate).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassSchedule;