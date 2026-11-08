export interface Assessment {
  id: string;
  schoolId: string;
  name: string;
  term: string; // e.g. "Term 1 - 2026"
  academicYear: string;
  gradeLevel: string; // e.g. "Grade 10"
  subject: string;
  totalMarks: number;
  status: 'DRAFT' | 'AWAITING_AUTHORIZATION' | 'PUBLISHED';
  createdAt: string;
  publishedAt?: string;
}

export interface ExamMark {
  id: string;
  assessmentId: string;
  studentId: string;
  studentName: string;
  admissionNumber: string;
  marksObtained: number;
  grade: string; // "A", "B", "C", "S", "F"
  rank?: number;
  remarks?: string;
}

export interface ReportCard {
  id: string;
  studentId: string;
  studentName: string;
  schoolName: string;
  term: string;
  academicYear: string;
  gradeLevel: string;
  classSection: string;
  attendancePercentage: number;
  totalSubjects: number;
  averageMarks: number;
  rankInClass: number;
  conductRemark: string;
  principalSignature: boolean;
  publishedDate: string;
  subjects: Array<{
    subjectName: string;
    marks: number;
    grade: string;
    classAverage: number;
  }>;
}

