import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { StorageService } from '../../utils/storage';
import { Users, Calendar, CheckSquare, FileText, TrendingUp, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const students = StorageService.getStudents();
  const classes = StorageService.getClasses();
  const tests = StorageService.getTests();
  const attendance = StorageService.getAttendance();

  const stats = [
    {
      name: 'Total Students',
      value: students.length,
      icon: Users,
      color: 'blue',
      change: '+4.75%'
    },
    {
      name: 'Active Classes',
      value: classes.filter(c => c.status === 'scheduled').length,
      icon: Calendar,
      color: 'green',
      change: '+54.02%'
    },
    {
      name: 'Tests Created',
      value: tests.length,
      icon: FileText,
      color: 'purple',
      change: '+14.05%'
    },
    {
      name: 'Attendance Rate',
      value: `${Math.round((attendance.filter(a => a.status === 'present').length / attendance.length) * 100) || 0}%`,
      icon: CheckSquare,
      color: 'yellow',
      change: '+2.02%'
    }
  ];

  const recentClasses = classes.slice(0, 5);
  const upcomingTests = tests.slice(0, 3);

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      purple: 'bg-purple-50 text-purple-600',
      yellow: 'bg-yellow-50 text-yellow-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="mt-2 opacity-90">
          Here's what's happening with your EdTech platform today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${getColorClasses(stat.color)}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="ml-2 text-sm font-medium text-green-600">{stat.change}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Classes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-600" />
              Recent Classes
            </h3>
          </div>
          <div className="p-6">
            {recentClasses.length > 0 ? (
              <div className="space-y-4">
                {recentClasses.map((cls) => (
                  <div key={cls.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{cls.title}</p>
                      <p className="text-sm text-gray-600">{cls.subject} - {cls.batch}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{cls.date}</p>
                      <p className="text-sm text-gray-600">{cls.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No classes scheduled</p>
            )}
          </div>
        </div>

        {/* Upcoming Tests */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-purple-600" />
              Recent Tests
            </h3>
          </div>
          <div className="p-6">
            {upcomingTests.length > 0 ? (
              <div className="space-y-4">
                {upcomingTests.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{test.title}</p>
                      <p className="text-sm text-gray-600">{test.subject} - {test.batch}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{test.timeLimit} min</p>
                      <p className="text-sm text-gray-600">{test.totalMarks} marks</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No tests created yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;