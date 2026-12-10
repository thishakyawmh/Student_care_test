export interface StudentRecord {
  id: string;
  admissionNo: string;
  name: string;
  gender: 'MALE' | 'FEMALE';
  grade: string;
  section: string;
  rollNo: number;
  dob: string;
  guardianName: string;
  guardianPhone: string;
  guardianRelation: string;
  address: string;
  attendanceRate: number;
  todayStatus: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  status: 'ACTIVE' | 'TRANSFERRED' | 'SUSPENDED';
}

export interface ClassStream {
  id: string;
  grade: string;
  section: string;
  room: string;
  classTeacher: string;
  totalStudents: number;
  presentToday: number;
  attendanceRate: number;
}

export type StaffRole =
  | 'Section Head'
  | 'Department Head'
  | 'Class Teacher'
  | 'Subject Teacher'
  | 'Assistant Teacher';

export interface TeacherRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  role: StaffRole;
  subjects: string[];
  assignedClasses: string[];
  status: 'ACTIVE' | 'ON_LEAVE';
}

export interface AssessmentRecord {
  id: string;
  title: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  academicYear: number;
  grade: string;
  subject: string;
  maxMarks: number;
  published: boolean;
  publishedDate?: string;
  averageScore: number;
  submissionProgress: number; // percentage of students marked
}

export interface StudentExamMark {
  studentId: string;
  studentName: string;
  admissionNo: string;
  marks: number;
  gradeLetter: 'A' | 'B' | 'C' | 'S' | 'F';
  remarks?: string;
}

export interface SchoolNoticeItem {
  id: string;
  title: string;
  content: string;
  targetAudience: 'ALL' | 'PRIMARY' | 'SECONDARY' | 'STAFF';
  priority: 'NORMAL' | 'URGENT' | 'EMERGENCY';
  publishedAt: string;
  authorName: string;
  sentNotificationCount: number;
}

export const mockClassStreams: ClassStream[] = [
  {
    id: 'cls-04b',
    grade: 'Grade 04',
    section: '04B',
    room: 'Hall A - Room 204',
    classTeacher: 'Mrs. Sujatha Perera',
    totalStudents: 42,
    presentToday: 39,
    attendanceRate: 92.8,
  },
  {
    id: 'cls-07a',
    grade: 'Grade 07',
    section: '07A',
    room: 'Middle School - Room 310',
    classTeacher: 'Mr. Bandara Dissanayake',
    totalStudents: 40,
    presentToday: 38,
    attendanceRate: 95.0,
  },
  {
    id: 'cls-10c',
    grade: 'Grade 10',
    section: '10C',
    room: 'Upper Block - Room 402',
    classTeacher: 'Mrs. Kanthi Wickrama',
    totalStudents: 38,
    presentToday: 36,
    attendanceRate: 94.7,
  },
  {
    id: 'cls-12sc',
    grade: 'Grade 12',
    section: '12 Science A',
    room: 'Science Lab Annex - 501',
    classTeacher: 'Dr. Athula Senaratne',
    totalStudents: 35,
    presentToday: 34,
    attendanceRate: 97.1,
  },
];

export const mockStudents: StudentRecord[] = [
  {
    id: 'stu-01',
    admissionNo: 'AC-2021-4892',
    name: 'Liam Chen Silva',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 12,
    dob: '2016-04-12',
    guardianName: 'Sunil Shantha Silva',
    guardianPhone: '+94 77 345 6789',
    guardianRelation: 'Father',
    address: '45/2 Barnes Place, Colombo 07',
    attendanceRate: 96.5,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-02',
    admissionNo: 'AC-2021-4888',
    name: 'Dineth Jayawardena',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 8,
    dob: '2016-02-19',
    guardianName: 'Nalini Jayawardena',
    guardianPhone: '+94 71 223 9988',
    guardianRelation: 'Mother',
    address: '12 Temple Road, Colombo 10',
    attendanceRate: 94.0,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-03',
    admissionNo: 'AC-2021-4905',
    name: 'Ravindu Vaas Perera',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 24,
    dob: '2016-06-05',
    guardianName: 'Chaminda Vaas Perera',
    guardianPhone: '+94 77 999 8877',
    guardianRelation: 'Father',
    address: '88 Havelock Road, Colombo 05',
    attendanceRate: 98.2,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-04',
    admissionNo: 'AC-2021-4871',
    name: 'Kusal Mendis Gunaratne',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 15,
    dob: '2016-01-28',
    guardianName: 'Gamini Gunaratne',
    guardianPhone: '+94 77 111 2233',
    guardianRelation: 'Father',
    address: '32 Galle Road, Bambalapitiya',
    attendanceRate: 91.2,
    todayStatus: 'LATE',
    status: 'ACTIVE',
  },
  {
    id: 'stu-05',
    admissionNo: 'AC-2021-4920',
    name: 'Thilina Bandara',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 31,
    dob: '2016-08-14',
    guardianName: 'Upul Bandara',
    guardianPhone: '+94 72 333 4455',
    guardianRelation: 'Father',
    address: '14 Ward Place, Colombo 07',
    attendanceRate: 88.5,
    todayStatus: 'ABSENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-06',
    admissionNo: 'AC-2021-4912',
    name: 'Sahan Wijesinghe',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 29,
    dob: '2016-07-22',
    guardianName: 'Priyantha Wijesinghe',
    guardianPhone: '+94 76 444 5566',
    guardianRelation: 'Father',
    address: '200 Cotta Road, Borella',
    attendanceRate: 97.1,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-07',
    admissionNo: 'AC-2021-4899',
    name: 'Kevin Fernando',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 18,
    dob: '2016-05-11',
    guardianName: 'Rohan Fernando',
    guardianPhone: '+94 75 555 6677',
    guardianRelation: 'Father',
    address: '19 Deanstone Place, Kollupitiya',
    attendanceRate: 93.4,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-08',
    admissionNo: 'AC-2021-4933',
    name: 'Nethmina Alwis',
    gender: 'MALE',
    grade: 'Grade 04',
    section: '04B',
    rollNo: 22,
    dob: '2016-09-03',
    guardianName: 'Sarath Alwis',
    guardianPhone: '+94 70 666 7788',
    guardianRelation: 'Father',
    address: '56 Baseline Road, Dematagoda',
    attendanceRate: 95.0,
    todayStatus: 'EXCUSED',
    status: 'ACTIVE',
  },
  {
    id: 'stu-09',
    admissionNo: 'AC-2018-3201',
    name: 'Sachin De Silva',
    gender: 'MALE',
    grade: 'Grade 07',
    section: '07A',
    rollNo: 4,
    dob: '2013-03-10',
    guardianName: 'Mahesh De Silva',
    guardianPhone: '+94 71 888 2211',
    guardianRelation: 'Father',
    address: '24 Flower Road, Colombo 07',
    attendanceRate: 96.0,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
  {
    id: 'stu-10',
    admissionNo: 'AC-2015-1940',
    name: 'Akash Jayasuriya',
    gender: 'MALE',
    grade: 'Grade 10',
    section: '10C',
    rollNo: 11,
    dob: '2010-11-20',
    guardianName: 'Dr. Jayasuriya',
    guardianPhone: '+94 77 999 1122',
    guardianRelation: 'Father',
    address: '10 Horton Place, Colombo 07',
    attendanceRate: 97.4,
    todayStatus: 'PRESENT',
    status: 'ACTIVE',
  },
];

export const mockTeachers: TeacherRecord[] = [
  {
    id: 'tch-01',
    name: 'Mrs. Sujatha Perera',
    email: 'sujatha.p@anandacollege.edu.lk',
    phone: '+94 77 222 3344',
    designation: 'Primary Section Head & Class Teacher 04B',
    role: 'Section Head',
    subjects: ['Mathematics', 'Sinhala', 'Environmental Studies'],
    assignedClasses: ['Grade 04B', 'Grade 04A'],
    status: 'ACTIVE',
  },
  {
    id: 'tch-02',
    name: 'Mr. Bandara Dissanayake',
    email: 'b.dissanayake@anandacollege.edu.lk',
    phone: '+94 71 333 4455',
    designation: 'Middle School Coordinator & Class Teacher 07A',
    role: 'Class Teacher',
    subjects: ['Mathematics', 'Science'],
    assignedClasses: ['Grade 07A', 'Grade 08C'],
    status: 'ACTIVE',
  },
  {
    id: 'tch-03',
    name: 'Dr. Athula Senaratne',
    email: 'a.senaratne@anandacollege.edu.lk',
    phone: '+94 76 444 7788',
    designation: 'A/L Science Section Head',
    role: 'Section Head',
    subjects: ['Chemistry'],
    assignedClasses: ['Grade 12 Science A', 'Grade 13 Science B'],
    status: 'ACTIVE',
  },
  {
    id: 'tch-04',
    name: 'Mrs. Pushpa Ranasinghe',
    email: 'pushpa.r@anandacollege.edu.lk',
    phone: '+94 75 888 9900',
    designation: 'English Department Head',
    role: 'Department Head',
    subjects: ['English Language', 'English Literature'],
    assignedClasses: ['Grade 04B', 'Grade 07A', 'Grade 10C'],
    status: 'ACTIVE',
  },
  {
    id: 'tch-05',
    name: 'Ven. Medhananda Thero',
    email: 'medhananda@anandacollege.edu.lk',
    phone: '+94 70 111 0000',
    designation: 'Department of Buddhist Studies Head',
    role: 'Department Head',
    subjects: ['Buddhism', 'Pali'],
    assignedClasses: ['Grade 04B', 'Grade 10C'],
    status: 'ACTIVE',
  },
];

export const mockAssessments: AssessmentRecord[] = [
  {
    id: 'asm-01',
    title: 'Term 1 Mathematics Evaluation',
    term: 'Term 1',
    academicYear: 2026,
    grade: 'Grade 04',
    subject: 'Mathematics',
    maxMarks: 100,
    published: true,
    publishedDate: '2026-02-05',
    averageScore: 84.6,
    submissionProgress: 100,
  },
  {
    id: 'asm-02',
    title: 'Term 1 Science & Health Studies',
    term: 'Term 1',
    academicYear: 2026,
    grade: 'Grade 04',
    subject: 'Science',
    maxMarks: 100,
    published: true,
    publishedDate: '2026-02-07',
    averageScore: 82.1,
    submissionProgress: 100,
  },
  {
    id: 'asm-03',
    title: 'Term 1 English Language',
    term: 'Term 1',
    academicYear: 2026,
    grade: 'Grade 04',
    subject: 'English',
    maxMarks: 100,
    published: false,
    averageScore: 87.5,
    submissionProgress: 95,
  },
  {
    id: 'asm-04',
    title: 'Term 1 Sinhala Language & Literature',
    term: 'Term 1',
    academicYear: 2026,
    grade: 'Grade 04',
    subject: 'Sinhala',
    maxMarks: 100,
    published: false,
    averageScore: 81.3,
    submissionProgress: 88,
  },
];

export const mockStudentMarks: Record<string, StudentExamMark[]> = {
  'asm-01': [
    { studentId: 'stu-01', studentName: 'Liam Chen Silva', admissionNo: 'AC-2021-4892', marks: 92, gradeLetter: 'A', remarks: 'Exceptional arithmetic problem solving.' },
    { studentId: 'stu-02', studentName: 'Dineth Jayawardena', admissionNo: 'AC-2021-4888', marks: 85, gradeLetter: 'A', remarks: 'Strong geometry concept mastery.' },
    { studentId: 'stu-03', studentName: 'Ravindu Vaas Perera', admissionNo: 'AC-2021-4905', marks: 98, gradeLetter: 'A', remarks: 'Outstanding performance, highest in class.' },
    { studentId: 'stu-04', studentName: 'Kusal Mendis Gunaratne', admissionNo: 'AC-2021-4871', marks: 74, gradeLetter: 'B', remarks: 'Good effort, practice word problems.' },
    { studentId: 'stu-05', studentName: 'Thilina Bandara', admissionNo: 'AC-2021-4920', marks: 66, gradeLetter: 'C', remarks: 'Needs additional practice in fractions.' },
    { studentId: 'stu-06', studentName: 'Sahan Wijesinghe', admissionNo: 'AC-2021-4912', marks: 88, gradeLetter: 'A' },
    { studentId: 'stu-07', studentName: 'Kevin Fernando', admissionNo: 'AC-2021-4899', marks: 79, gradeLetter: 'B' },
    { studentId: 'stu-08', studentName: 'Nethmina Alwis', admissionNo: 'AC-2021-4933', marks: 84, gradeLetter: 'A' },
  ],
};

export const mockSchoolNotices: SchoolNoticeItem[] = [
  {
    id: 'not-01',
    title: 'Annual Inter-House Athletic Meet 2026 Schedule',
    content: 'The Ananda College Annual Athletic Meet will take place at Sugathadasa Stadium on February 26th. Parents are invited to attend the opening march past at 08:30 AM.',
    targetAudience: 'ALL',
    priority: 'NORMAL',
    publishedAt: '2 days ago',
    authorName: 'Mr. Lal Dissanayake (Principal)',
    sentNotificationCount: 3450,
  },
  {
    id: 'not-02',
    title: 'Adverse Weather Advisory — Early Dismissal Protocol',
    content: 'Due to severe weather warnings in Western Province, primary classes (Grades 1-5) will dismiss at 12:30 PM today. School transport vans have been informed.',
    targetAudience: 'PRIMARY',
    priority: 'EMERGENCY',
    publishedAt: 'Today, 09:15 AM',
    authorName: 'School Safety Bureau',
    sentNotificationCount: 1320,
  },
  {
    id: 'not-03',
    title: 'Term 1 Parent-Teacher Consultations',
    content: 'Consultation slots for Grade 4 and Grade 7 will be open next Friday from 01:30 PM to 04:30 PM in the primary auditorium.',
    targetAudience: 'PRIMARY',
    priority: 'NORMAL',
    publishedAt: '3 days ago',
    authorName: 'Mrs. Sujatha Perera',
    sentNotificationCount: 840,
  },
];

