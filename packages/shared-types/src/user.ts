export type UserRole = 'ADMIN' | 'TEACHER' | 'CAREGIVER' | 'STUDENT';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  schoolId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  studentIdNumber: string;
  dateOfBirth: string;
  gradeLevel: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalNotes?: string;
  caregiverIds: string[];
}

export interface CaregiverProfile {
  id: string;
  userId: string;
  relationship: string;
  primaryPhone: string;
  secondaryPhone?: string;
  address?: string;
  studentIds: string[];
}

