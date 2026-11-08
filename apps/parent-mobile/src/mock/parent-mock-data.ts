export interface ChildSubjectMark {
  subject: string;
  marks: number;
  grade: 'A' | 'B' | 'C' | 'S' | 'F';
  remarks?: string;
}

export interface LinkedChild {
  id: string;
  name: string;
  admissionNo: string;
  schoolName: string;
  grade: string;
  section: string;
  rollNo: number;
  teacherName: string;
  attendanceRate: number;
  todayStatus: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  todayTime: string;
  termAverage: number;
  classRank: string;
  marks: ChildSubjectMark[];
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
    rollNo: 12,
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
  },
  {
    id: 'child-02',
    name: 'Maya Shantha',
    admissionNo: 'VV-2023-1104',
    schoolName: 'Visakha Vidyalaya, Colombo 05',
    grade: 'Grade 2',
    section: 'Grade 2A',
    rollNo: 5,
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
  },
];

export const mockParentNotices: ParentNotice[] = [
  {
    id: 'not-01',
    title: 'Adverse Weather Advisory — Early Dismissal at 12:30 PM',
    content: 'Western Province Ministry of Education advisory: Primary sections will dismiss early at 12:30 PM today. School vans and transport services have been instructed.',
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

