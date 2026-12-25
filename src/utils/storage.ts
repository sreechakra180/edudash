import { User, Student, Class, Attendance, Test, TestSubmission } from '../types';

const STORAGE_KEYS = {
  USERS: 'edtech_users',
  STUDENTS: 'edtech_students',
  CLASSES: 'edtech_classes',
  ATTENDANCE: 'edtech_attendance',
  TESTS: 'edtech_tests',
  SUBMISSIONS: 'edtech_submissions',
  CURRENT_USER: 'edtech_current_user'
};

export const StorageService = {
  // Generic storage methods
  get: <T>(key: string): T[] => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  set: <T>(key: string, data: T[]): void => {
    localStorage.setItem(key, JSON.stringify(data));
  },

  // User methods
  getUsers: (): User[] => StorageService.get<User>(STORAGE_KEYS.USERS),
  setUsers: (users: User[]): void => StorageService.set(STORAGE_KEYS.USERS, users),
  
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },
  
  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  // Student methods
  getStudents: (): Student[] => StorageService.get<Student>(STORAGE_KEYS.STUDENTS),
  setStudents: (students: Student[]): void => StorageService.set(STORAGE_KEYS.STUDENTS, students),

  // Class methods
  getClasses: (): Class[] => StorageService.get<Class>(STORAGE_KEYS.CLASSES),
  setClasses: (classes: Class[]): void => StorageService.set(STORAGE_KEYS.CLASSES, classes),

  // Attendance methods
  getAttendance: (): Attendance[] => StorageService.get<Attendance>(STORAGE_KEYS.ATTENDANCE),
  setAttendance: (attendance: Attendance[]): void => StorageService.set(STORAGE_KEYS.ATTENDANCE, attendance),

  // Test methods
  getTests: (): Test[] => StorageService.get<Test>(STORAGE_KEYS.TESTS),
  setTests: (tests: Test[]): void => StorageService.set(STORAGE_KEYS.TESTS, tests),

  // Submission methods
  getSubmissions: (): TestSubmission[] => StorageService.get<TestSubmission>(STORAGE_KEYS.SUBMISSIONS),
  setSubmissions: (submissions: TestSubmission[]): void => StorageService.set(STORAGE_KEYS.SUBMISSIONS, submissions),

  // Initialize demo data
  initializeDemoData: (): void => {
    if (StorageService.getUsers().length === 0) {
      const demoUsers: User[] = [
        {
          id: '1',
          name: 'Admin User',
          email: 'admin@edtech.com',
          role: 'admin',
          planType: '6-month',
          planExpiry: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
          active: true,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'John Teacher',
          email: 'teacher@edtech.com',
          role: 'teacher',
          planType: '3-month',
          planExpiry: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
          active: true,
          createdAt: new Date().toISOString()
        }
      ];
      StorageService.setUsers(demoUsers);

      const demoStudents: Student[] = [
        {
          id: '1',
          name: 'Alice Johnson',
          email: 'alice@example.com',
          phone: '+1234567890',
          batch: 'Batch A',
          class: '10th Grade',
          parentEmail: 'parent1@example.com',
          parentPhone: '+1234567891',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Bob Smith',
          email: 'bob@example.com',
          phone: '+1234567892',
          batch: 'Batch A',
          class: '10th Grade',
          parentEmail: 'parent2@example.com',
          parentPhone: '+1234567893',
          createdAt: new Date().toISOString()
        }
      ];
      StorageService.setStudents(demoStudents);
    }
  }
};