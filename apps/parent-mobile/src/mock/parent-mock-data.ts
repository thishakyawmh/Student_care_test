export interface ChildSubjectMark {
  subject: string;
  marks: number;
  grade: 'A' | 'B' | 'C' | 'S' | 'F';
  remarks?: string;
}

export interface TermResult {
  id: string;
  label: string;
  year: number;
  termNumber: number;
  average: number;
  classRank: string;
  marks: ChildSubjectMark[];
}

export interface LinkedChild {
  id: string;
  name: string;
  admissionNo: string;
  schoolName: string;
  grade: string;
  section: string;
  teacherName: string;
  attendanceRate: number;
  todayStatus: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  todayTime: string;
  termAverage: number;
  classRank: string;
  marks: ChildSubjectMark[];
  terms?: TermResult[];
}

export interface ParentNotice {
  id: string;
  title: string;
  content: string;
  schoolName: string;
  priority: 'NORMAL' | 'URGENT' | 'EMERGENCY';
  date: string;
  isRead: boolean;
}

export const mockParentUser = {
  name: 'Sunil Shantha Silva',
  nic: '198212401822',
  phone: '+94 77 345 6789',
  email: 'sunil.silva@gmail.com',
  emailVerified: true,
  address: '45/2 Barnes Place, Colombo 07',
  activeChildId: 'child-01',
};

export const mockLinkedChildren: LinkedChild[] = [
  {
    id: 'child-01',
    name: 'Liam Chen Silva',
    admissionNo: 'AC-2021-4892',
    schoolName: 'Ananda College, Colombo 10',
    grade: 'Grade 4',
    section: 'Grade 4B',
    teacherName: 'Mrs. Sujatha Perera',
    attendanceRate: 96.5,
    todayStatus: 'PRESENT',
    todayTime: '08:02 AM',
    termAverage: 89.8,
    classRank: '3 / 42',
    marks: [
      { subject: 'Mathematics', marks: 92, grade: 'A', remarks: 'Outstanding problem solving and mental arithmetic.' },
      { subject: 'Science & Health', marks: 88, grade: 'A', remarks: 'Thorough understanding of nature & biology units.' },
      { subject: 'English Language', marks: 95, grade: 'A', remarks: 'Top mark in reading comprehension and spelling.' },
      { subject: 'Sinhala Language', marks: 84, grade: 'A', remarks: 'Very neat handwriting and creative composition.' },
      { subject: 'Buddhism & Ethics', marks: 90, grade: 'A', remarks: 'Consistently displays good values and mindfulness.' },
    ],
    terms: [
      {
        id: '2026-t1',
        label: 'TERM 1 • 2026',
        year: 2026,
        termNumber: 1,
        average: 89.8,
        classRank: '3 / 42',
        marks: [
          { subject: 'Mathematics', marks: 92, grade: 'A' },
          { subject: 'Science & Health', marks: 88, grade: 'A' },
          { subject: 'English Language', marks: 95, grade: 'A' },
          { subject: 'Sinhala Language', marks: 84, grade: 'A' },
          { subject: 'Buddhism & Ethics', marks: 90, grade: 'A' },
        ],
      },
      {
        id: '2025-t3',
        label: 'TERM 3 • 2025',
        year: 2025,
        termNumber: 3,
        average: 87.4,
        classRank: '5 / 42',
        marks: [
          { subject: 'Mathematics', marks: 89, grade: 'A' },
          { subject: 'Science & Health', marks: 86, grade: 'A' },
          { subject: 'English Language', marks: 92, grade: 'A' },
          { subject: 'Sinhala Language', marks: 82, grade: 'A' },
          { subject: 'Buddhism & Ethics', marks: 88, grade: 'A' },
        ],
      },
      {
        id: '2025-t2',
        label: 'TERM 2 • 2025',
        year: 2025,
        termNumber: 2,
        average: 83.4,
        classRank: '7 / 42',
        marks: [
          { subject: 'Mathematics', marks: 85, grade: 'A' },
          { subject: 'Science & Health', marks: 82, grade: 'A' },
          { subject: 'English Language', marks: 90, grade: 'A' },
          { subject: 'Sinhala Language', marks: 73, grade: 'B' },
          { subject: 'Buddhism & Ethics', marks: 87, grade: 'A' },
        ],
      },
    ],
  },
  {
    id: 'child-02',
    name: 'Maya Shantha',
    admissionNo: 'VV-2023-1104',
    schoolName: 'Visakha Vidyalaya, Colombo 05',
    grade: 'Grade 2',
    section: 'Grade 2A',
    teacherName: 'Mrs. K. Wickramasinghe',
    attendanceRate: 98.0,
    todayStatus: 'PRESENT',
    todayTime: '07:55 AM',
    termAverage: 92.5,
    classRank: '2 / 38',
    marks: [
      { subject: 'Primary Mathematics', marks: 94, grade: 'A', remarks: 'Very quick with additions and patterns.' },
      { subject: 'Environmental Studies', marks: 90, grade: 'A', remarks: 'Participates eagerly in class projects.' },
      { subject: 'English Language', marks: 96, grade: 'A', remarks: 'Fluent reading and phonics mastery.' },
      { subject: 'Sinhala Language', marks: 88, grade: 'A', remarks: 'Excellent storytelling ability.' },
    ],
    terms: [
      {
        id: '2026-t1',
        label: 'TERM 1 • 2026',
        year: 2026,
        termNumber: 1,
        average: 92.5,
        classRank: '2 / 38',
        marks: [
          { subject: 'Primary Mathematics', marks: 94, grade: 'A' },
          { subject: 'Environmental Studies', marks: 90, grade: 'A' },
          { subject: 'English Language', marks: 96, grade: 'A' },
          { subject: 'Sinhala Language', marks: 88, grade: 'A' },
        ],
      },
      {
        id: '2025-t3',
        label: 'TERM 3 • 2025',
        year: 2025,
        termNumber: 3,
        average: 89.5,
        classRank: '3 / 38',
        marks: [
          { subject: 'Primary Mathematics', marks: 91, grade: 'A' },
          { subject: 'Environmental Studies', marks: 88, grade: 'A' },
          { subject: 'English Language', marks: 94, grade: 'A' },
          { subject: 'Sinhala Language', marks: 85, grade: 'A' },
        ],
      },
      {
        id: '2025-t2',
        label: 'TERM 2 • 2025',
        year: 2025,
        termNumber: 2,
        average: 86.0,
        classRank: '4 / 38',
        marks: [
          { subject: 'Primary Mathematics', marks: 87, grade: 'A' },
          { subject: 'Environmental Studies', marks: 84, grade: 'A' },
          { subject: 'English Language', marks: 91, grade: 'A' },
          { subject: 'Sinhala Language', marks: 82, grade: 'A' },
        ],
      },
    ],
  },
];

export const mockParentNotices: ParentNotice[] = [
  {
    id: 'not-01',
    title: 'Adverse Weather Advisory — Early Dismissal at 12:30 PM',
    content: 'Western Province education advisory: Primary sections will dismiss early at 12:30 PM today. School vans and transport services have been instructed.',
    schoolName: 'Ananda College',
    priority: 'EMERGENCY',
    date: 'Today, 09:15 AM',
    isRead: false,
  },
  {
    id: 'not-02',
    title: 'Annual Inter-House Athletic Meet 2026',
    content: 'Parents and guardians are cordially invited to attend the opening march past at Sugathadasa Stadium on February 26th starting at 08:30 AM.',
    schoolName: 'Ananda College',
    priority: 'NORMAL',
    date: '2 days ago',
    isRead: true,
  },
  {
    id: 'not-03',
    title: 'Grade 4 Parent-Teacher Consultations Open',
    content: 'Consultation appointment slots with Mrs. Sujatha Perera will take place next Friday from 01:30 PM to 04:30 PM.',
    schoolName: 'Ananda College',
    priority: 'NORMAL',
    date: '3 days ago',
    isRead: true,
  },
];

