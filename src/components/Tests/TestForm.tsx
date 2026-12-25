import React, { useState } from 'react';
import { Test, Question } from '../../types';
import { ArrowLeft, Save, X, Plus, Trash2 } from 'lucide-react';
import { StorageService } from '../../utils/storage';

interface TestFormProps {
  test?: Test | null;
  onSubmit: (testData: Omit<Test, 'id' | 'createdAt' | 'createdBy'>) => void;
  onCancel: () => void;
}

const TestForm: React.FC<TestFormProps> = ({ test, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: test?.title || '',
    subject: test?.subject || '',
    batch: test?.batch || '',
    timeLimit: test?.timeLimit || 60,
    assignedTo: test?.assignedTo || []
  });

  const [questions, setQuestions] = useState<Question[]>(
    test?.questions || [
      {
        id: '1',
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        marks: 1
      }
    ]
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const students = StorageService.getStudents();
  const batches = [...new Set(students.map(s => s.batch))];
  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Test title is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.batch.trim()) {
      newErrors.batch = 'Batch is required';
    }

    if (!formData.timeLimit || formData.timeLimit <= 0) {
      newErrors.timeLimit = 'Time limit must be greater than 0';
    }

    // Validate questions
    questions.forEach((question, index) => {
      if (!question.question.trim()) {
        newErrors[`question_${index}`] = `Question ${index + 1} is required`;
      }
      
      const hasEmptyOption = question.options.some(option => !option.trim());
      if (hasEmptyOption) {
        newErrors[`options_${index}`] = `All options for Question ${index + 1} are required`;
      }

      if (question.marks <= 0) {
        newErrors[`marks_${index}`] = `Marks for Question ${index + 1} must be greater than 0`;
      }
    });

    if (questions.length === 0) {
      newErrors.questions = 'At least one question is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...formData,
        questions,
        totalMarks
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      marks: 1
    };
    setQuestions([...questions, newQuestion]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    setQuestions(questions.map((q, i) => 
      i === index ? { ...q, [field]: value } : q
    ));
    // Clear error when user starts typing
    const errorKey = `${field}_${index}`;
    if (errors[errorKey]) {
      setErrors(prev => ({ ...prev, [errorKey]: '' }));
    }
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    setQuestions(questions.map((q, i) => 
      i === questionIndex ? {
        ...q,
        options: q.options.map((opt, j) => j === optionIndex ? value : opt)
      } : q
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={onCancel}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {test ? 'Edit Test' : 'Create New Test'}
            </h1>
            <p className="text-gray-600">
              {test ? 'Update test information and questions' : 'Create a new MCQ test for your students'}
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Test Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Test Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Test Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.title ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter test title"
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.subject ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter subject"
                />
                {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Batch *
                </label>
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.batch ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select batch</option>
                  {batches.map(batch => (
                    <option key={batch} value={batch}>{batch}</option>
                  ))}
                </select>
                {errors.batch && <p className="mt-1 text-sm text-red-600">{errors.batch}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time Limit (minutes) *
                </label>
                <input
                  type="number"
                  name="timeLimit"
                  value={formData.timeLimit}
                  onChange={handleChange}
                  min="1"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.timeLimit ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="60"
                />
                {errors.timeLimit && <p className="mt-1 text-sm text-red-600">{errors.timeLimit}</p>}
              </div>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                <strong>Test Summary:</strong> {questions.length} question{questions.length !== 1 ? 's' : ''}, 
                Total Marks: {totalMarks}, Duration: {formData.timeLimit} minutes
              </p>
            </div>
          </div>

          {/* Questions */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Questions</h3>
              <button
                type="button"
                onClick={addQuestion}
                className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Question</span>
              </button>
            </div>

            {errors.questions && <p className="mb-4 text-sm text-red-600">{errors.questions}</p>}

            <div className="space-y-6">
              {questions.map((question, questionIndex) => (
                <div key={question.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-md font-medium text-gray-900">
                      Question {questionIndex + 1}
                    </h4>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(questionIndex)}
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Question Text *
                      </label>
                      <input
                        type="text"
                        value={question.question}
                        onChange={(e) => updateQuestion(questionIndex, 'question', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors[`question_${questionIndex}`] ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter your question"
                      />
                      {errors[`question_${questionIndex}`] && (
                        <p className="mt-1 text-sm text-red-600">{errors[`question_${questionIndex}`]}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Answer Options *
                      </label>
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex items-center space-x-3">
                            <input
                              type="radio"
                              name={`correct_${questionIndex}`}
                              checked={question.correctAnswer === optionIndex}
                              onChange={() => updateQuestion(questionIndex, 'correctAnswer', optionIndex)}
                              className="text-blue-600 focus:ring-blue-500"
                            />
                            <div className="flex-1">
                              <input
                                type="text"
                                value={option}
                                onChange={(e) => updateOption(questionIndex, optionIndex, e.target.value)}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                  errors[`options_${questionIndex}`] ? 'border-red-300' : 'border-gray-300'
                                }`}
                                placeholder={`Option ${optionIndex + 1}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      {errors[`options_${questionIndex}`] && (
                        <p className="mt-1 text-sm text-red-600">{errors[`options_${questionIndex}`]}</p>
                      )}
                      <p className="mt-2 text-xs text-gray-500">
                        Select the radio button next to the correct answer
                      </p>
                    </div>

                    <div className="w-32">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marks *
                      </label>
                      <input
                        type="number"
                        value={question.marks}
                        onChange={(e) => updateQuestion(questionIndex, 'marks', parseInt(e.target.value))}
                        min="1"
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors[`marks_${questionIndex}`] ? 'border-red-300' : 'border-gray-300'
                        }`}
                      />
                      {errors[`marks_${questionIndex}`] && (
                        <p className="mt-1 text-sm text-red-600">{errors[`marks_${questionIndex}`]}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>{test ? 'Update Test' : 'Create Test'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TestForm;