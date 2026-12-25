export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  planType: 'free' | 'monthly' | '3-month' | '6-month';
  planExpiry: string;
  active: boolean;
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  batch: string;
  class: string;
  parentEmail?: string;
  parentPhone?: string;
  createdAt: string;
}

export interface Class {
  id: string;
  title: string;
  subject: string;
  batch: string;
  teacher: string;
  date: string;
  time: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Attendance {
  id: string;
  classId: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  markedBy: string;
}

export interface Test {
  id: string;
  title: string;
  subject: string;
  batch: string;
  questions: Question[];
  timeLimit: number;
  totalMarks: number;
  createdBy: string;
  createdAt: string;
  assignedTo: string[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  marks: number;
}

export interface TestSubmission {
  id: string;
  testId: string;
  studentId: string;
  answers: number[];
  score: number;
  submittedAt: string;
  timeTaken: number;
}

export interface PerformanceData {
  studentId: string;
  attendancePercentage: number;
  averageTestScore: number;
  testsAttempted: number;
  subjectWiseScores: { [subject: string]: number };
}