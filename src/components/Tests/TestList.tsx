import React, { useState } from 'react';
import { StorageService } from '../../utils/storage';
import { Test } from '../../types';
import { Plus, Search, FileText, Clock, Target, Users } from 'lucide-react';
import TestForm from './TestForm';

const TestList: React.FC = () => {
  const [tests, setTests] = useState<Test[]>(StorageService.getTests());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTest, setEditingTest] = useState<Test | null>(null);

  const subjects = [...new Set(tests.map(t => t.subject))];
  
  const filteredTests = tests.filter(test => {
    const matchesSearch = test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === '' || test.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const handleAddTest = (testData: Omit<Test, 'id' | 'createdAt' | 'createdBy'>) => {
    const newTest: Test = {
      ...testData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      createdBy: 'Current User'
    };
    
    const updatedTests = [...tests, newTest];
    setTests(updatedTests);
    StorageService.setTests(updatedTests);
    setShowForm(false);
  };

  const handleEditTest = (testData: Omit<Test, 'id' | 'createdAt' | 'createdBy'>) => {
    if (!editingTest) return;
    
    const updatedTest: Test = {
      ...editingTest,
      ...testData
    };
    
    const updatedTests = tests.map(t => 
      t.id === editingTest.id ? updatedTest : t
    );
    
    setTests(updatedTests);
    StorageService.setTests(updatedTests);
    setEditingTest(null);
    setShowForm(false);
  };

  const handleDeleteTest = (id: string) => {
    if (window.confirm('Are you sure you want to delete this test?')) {
      const updatedTests = tests.filter(t => t.id !== id);
      setTests(updatedTests);
      StorageService.setTests(updatedTests);
    }
  };

  const openEditForm = (test: Test) => {
    setEditingTest(test);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTest(null);
  };

  if (showForm) {
    return (
      <TestForm
        test={editingTest}
        onSubmit={editingTest ? handleEditTest : handleAddTest}
        onCancel={closeForm}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tests</h1>
          <p className="text-gray-600 mt-1">Create and manage online MCQ tests</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Create Test</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Tests</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or subject"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Subject</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTests.map((test) => (
          <div key={test.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{test.title}</h3>
                  <p className="text-sm text-gray-600">{test.subject}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{test.timeLimit} minutes</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Target className="h-4 w-4" />
                  <span>{test.totalMarks} marks</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>{test.batch}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">
                  {test.questions.length} question{test.questions.length !== 1 ? 's' : ''}
                </span>
                <span className="text-gray-600">
                  {test.assignedTo.length} student{test.assignedTo.length !== 1 ? 's' : ''} assigned
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
              <span className="text-xs text-gray-500">
                Created: {new Date(test.createdAt).toLocaleDateString()}
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={() => openEditForm(test)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteTest(test.id)}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTests.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No tests found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || selectedSubject 
              ? 'Try adjusting your search filters' 
              : 'Get started by creating your first test'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default TestList;