export interface School {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  principalName: string;
  activeAcademicYear: string;
  createdAt: string;
  updatedAt: string;
}

export interface Classroom {
  id: string;
  schoolId: string;
  name: string;
  grade: string;
  section: string;
  teacherId: string;
  capacity: number;
}

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classroomId: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
  recordedByUserId: string;
  recordedAt: string;
}

