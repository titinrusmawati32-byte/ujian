export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // Index 0-3
  points: number;
  category?: string; // Subject category (e.g. Matematika, Seni dan Budaya, etc.)
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  durationMinutes: number; // in minutes
  totalQuestions: number;
  questions: Question[];
}

export interface StudentSession {
  id: string;
  name: string;
  avatar: string;
  status: "safe" | "warning" | "alert";
  violationReason?: string;
  activeExam: string;
  cameraActive: boolean;
  score?: number;
}

export interface UserAccount {
  username: string;
  password?: string;
  role: "admin" | "student";
  name: string;
}

export interface ExamAttempt {
  examId: string;
  studentId: string;
  studentName: string;
  answers: { [questionId: number]: number }; // questionId -> selectedOptionIdx
  flagged: { [questionId: number]: boolean }; // questionId -> isFlagged
  startTime: number;
  endedTime?: number;
  warningsCount: number;
  isTerminated: boolean;
  score?: number;
}
