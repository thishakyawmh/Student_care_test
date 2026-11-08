export type SchoolStatus = 'Active' | 'Pending' | 'Suspended';
export type SchoolType = 'Public' | 'Semi-Government' | 'Private' | 'International';

export interface School {
  id: string;
  code: string;
  name: string;
  type: SchoolType;
  category: string;
  province: string;
  district: string;
  zone: string;
  division: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  principalName: string;
  status: SchoolStatus;
  totalStudents: number;
  totalTeachers: number;
  totalClassrooms: number;
  city?: string;
  state?: string;
  phone?: string;
  activeAcademicYear?: string;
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
