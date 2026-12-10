'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';

interface Division {
  id: 'primary' | 'secondary' | 'tertiary';
  name: string;
  gradesSpan: string;
  grades: number[];
  classCount: number;
  studentCount: number;
  badgeColor: string;
  iconBg: string;
  iconColor: string;
}

const DIVISIONS: Division[] = [
  {
    id: 'primary',
    name: 'Primary',
    gradesSpan: 'Grades 01 – 05',
    grades: [1, 2, 3, 4, 5],
    classCount: 30,
    studentCount: 1200,
    badgeColor: 'bg-[#d3e3fd] text-[#041e49] border border-[#c2d7fa]',
    iconBg: 'bg-[#d3e3fd]',
    iconColor: 'text-[#0b57d0]',
  },
  {
    id: 'secondary',
    name: 'Secondary',
    gradesSpan: 'Grades 06 – 11',
    grades: [6, 7, 8, 9, 10, 11],
    classCount: 36,
    studentCount: 1540,
    badgeColor: 'bg-[#e6f4ea] text-[#137333] border border-[#ceead6]',
    iconBg: 'bg-[#e6f4ea]',
    iconColor: 'text-[#137333]',
  },
  {
    id: 'tertiary',
    name: 'Tertiary',
    gradesSpan: 'Grades 12 – 13',
    grades: [12, 13],
    classCount: 12,
    studentCount: 710,
    badgeColor: 'bg-[#fef7e0] text-[#b06000] border border-[#feefc3]',
    iconBg: 'bg-[#fef7e0]',
    iconColor: 'text-[#b06000]',
  },
];

// Helper to format grade numbers with leading zero (e.g. Grade 01, Grade 02)
const formatGrade = (grade: number): string => (grade < 10 ? `0${grade}` : `${grade}`);

interface ClassroomItem {
  id: string;
  name: string;
  grade: string;
  section: string;
  room: string;
  classTeacher: string;
  studentCount: number;
  status: string;
}

interface ClassStudentItem {
  id: string;
  rollNo: number;
  admissionNo: string;
  name: string;
  gender: string;
  status: 'PRESENT' | 'LATE' | 'ABSENT';
  arrivalTime: string | null;
  departureTime: string | null;
  parentNotified: boolean;
  guardianName: string;
  guardianPhone: string;
  attendanceRate: number;
  mathMark: number;
  scienceMark: number;
  englishMark: number;
  sinhalaMark: number;
}

// Helper to generate mock classroom streams for a grade
function getClassroomsForGrade(grade: number): ClassroomItem[] {
  const letters = grade >= 12 ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C', 'D', 'E', 'F'];
  const teachers = [
    'Mrs. Sujatha Perera',
    'Mr. Bandara Dissanayake',
    'Mrs. Kanthi Wickrama',
    'Dr. Athula Senaratne',
    'Mrs. Nirmala Fernando',
    'Mr. Rohan Kulatunga',
  ];

  const formattedGrade = formatGrade(grade);

  return letters.map((letter, index) => ({
    id: `cls-${formattedGrade}-${letter.toLowerCase()}`,
    name: `${formattedGrade} - ${letter}`,
    grade: `Grade ${formattedGrade}`,
    section: letter,
    room: `Room ${grade * 100 + index + 1}`,
    classTeacher: teachers[index % teachers.length],
    studentCount: grade >= 12 ? 35 : 40,
    status: 'ACTIVE',
  }));
}

function ManageClassesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlDivision = searchParams?.get('division') || null;
  const urlGrade = searchParams?.get('grade') ? parseInt(searchParams.get('grade')!, 10) : null;
  const urlClass = searchParams?.get('class') || null;

  // Local state supports instant click feedback alongside URL navigation
  const [localDivision, setLocalDivision] = useState<string | null>(null);
  const [localGrade, setLocalGrade] = useState<number | null>(null);
  const [localClass, setLocalClass] = useState<string | null>(null);

  // Classroom data management state
  const [classDataByGrade, setClassDataByGrade] = useState<Record<number, ClassroomItem[]>>({});
  const [editingClass, setEditingClass] = useState<ClassroomItem | null>(null);
  const [classToDelete, setClassToDelete] = useState<ClassroomItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form fields for editing class card
  const [editName, setEditName] = useState('');
  const [editTeacher, setEditTeacher] = useState('');
  const [editCapacity, setEditCapacity] = useState(40);

  const activeDivisionId = localDivision || urlDivision;
  const activeGradeNum = localGrade || urlGrade;
  const activeClassId = localClass || urlClass;

  const activeDivisionData = activeDivisionId
    ? DIVISIONS.find((d) => d.id.toLowerCase() === activeDivisionId.toLowerCase()) || null
    : null;

  const currentGradeClasses: ClassroomItem[] = useMemo(() => {
    return activeGradeNum
      ? classDataByGrade[activeGradeNum] || getClassroomsForGrade(activeGradeNum)
      : [];
  }, [activeGradeNum, classDataByGrade]);

  const activeClassData: ClassroomItem | null = useMemo(() => {
    if (!activeClassId || !activeGradeNum || currentGradeClasses.length === 0) return null;
    return (
      currentGradeClasses.find(
        (c) =>
          c.id === activeClassId ||
          c.id.toLowerCase() === activeClassId.toLowerCase() ||
          c.section.toLowerCase() === activeClassId.toLowerCase() ||
          c.name.toLowerCase().replace(/\s+/g, '') === activeClassId.toLowerCase().replace(/\s+/g, '') ||
          c.name.toLowerCase() === activeClassId.toLowerCase()
      ) || currentGradeClasses[0] || null
    );
  }, [activeClassId, activeGradeNum, currentGradeClasses]);

  // Keep local drilldown state synchronized with browser Back/Forward URL updates
  useEffect(() => {
    setLocalDivision(urlDivision);
    setLocalGrade(urlGrade);
    setLocalClass(urlClass);
  }, [urlDivision, urlGrade, urlClass]);

  // Sync settings when active classroom changes
  useEffect(() => {
    if (activeClassData) {
      setSettingsTeacher(activeClassData.classTeacher);
      setSettingsCapacity(activeClassData.studentCount);
    }
  }, [activeClassData]);

  // Level 4 Tabs: Attendance (Default selected), Grades, Notices, Students, Class Settings
  const [activeClassTab, setActiveClassTab] = useState<'attendance' | 'grades' | 'notices' | 'students' | 'settings'>('attendance');

  // Attendance Tab State
  const [attendanceDate, setAttendanceDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });
  const [studentSearch, setStudentSearch] = useState('');
  const [studentToAdjust, setStudentToAdjust] = useState<ClassStudentItem | null>(null);
  const [adjustedStatus, setAdjustedStatus] = useState<'PRESENT' | 'LATE' | 'ABSENT'>('PRESENT');

  // Notices Tab State
  const [showNoticeModal, setShowNoticeModal] = useState(false);

  // Close open modals on Escape key
  useEffect(() => {
    if (!showNoticeModal && !studentToAdjust && !editingClass && !classToDelete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNoticeModal(false);
        setStudentToAdjust(null);
        setEditingClass(null);
        setClassToDelete(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showNoticeModal, studentToAdjust, editingClass, classToDelete]);
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [classNotices, setClassNotices] = useState([
    {
      id: 'cn-1',
      title: 'Term 1 Parent Consultation Evening Schedule',
      content: 'Individual parent consultations for mid-term academic progress will be conducted this Friday in the classroom from 08:30 AM to 12:30 PM.',
      author: 'Class Teacher',
      date: 'Yesterday at 03:30 PM',
      deliveredCount: 40,
    },
    {
      id: 'cn-2',
      title: 'Science Practical Workbook Submission Reminder',
      content: 'Please ensure students complete exercises 4 & 5 in their science activity journals for tomorrow morning inspection.',
      author: 'Academic Section',
      date: 'Feb 08, 2026',
      deliveredCount: 40,
    },
  ]);

  // Class Settings Tab State
  const [settingsTeacher, setSettingsTeacher] = useState(activeClassData?.classTeacher || 'Mrs. Sujatha Perera');
  const [settingsCapacity, setSettingsCapacity] = useState(activeClassData?.studentCount || 40);
  const [settingsRoom, setSettingsRoom] = useState('Room 204');
  const [settingsMedium, setSettingsMedium] = useState('Sinhala Medium');

  // Class-specific mock students roster stored per classroom ID
  const [studentsByClass, setStudentsByClass] = useState<Record<string, ClassStudentItem[]>>({});

  const getDefaultClassStudents = (classId: string, gradeNum: number): ClassStudentItem[] => {
    const baseStudents: ClassStudentItem[] = [
      {
        id: 'stu-c1',
        rollNo: 1,
        admissionNo: `AC-${2026 - gradeNum}-4892`,
        name: 'Liam Chen Silva',
        gender: 'MALE',
        status: 'PRESENT',
        arrivalTime: '07:12 AM',
        departureTime: '01:35 PM',
        parentNotified: true,
        guardianName: 'Sunil Shantha Silva',
        guardianPhone: '+94 77 345 6789',
        attendanceRate: 96.5,
        mathMark: 92,
        scienceMark: 88,
        englishMark: 95,
        sinhalaMark: 84,
      },
      {
        id: 'stu-c2',
        rollNo: 2,
        admissionNo: `AC-${2026 - gradeNum}-4888`,
        name: 'Dineth Jayawardena',
        gender: 'MALE',
        status: 'PRESENT',
        arrivalTime: '07:15 AM',
        departureTime: null,
        parentNotified: true,
        guardianName: 'Nalini Jayawardena',
        guardianPhone: '+94 71 223 9988',
        attendanceRate: 94.0,
        mathMark: 85,
        scienceMark: 90,
        englishMark: 88,
        sinhalaMark: 82,
      },
      {
        id: 'stu-c3',
        rollNo: 3,
        admissionNo: `AC-${2026 - gradeNum}-4905`,
        name: 'Ravindu Vaas Perera',
        gender: 'MALE',
        status: 'PRESENT',
        arrivalTime: '07:18 AM',
        departureTime: '01:38 PM',
        parentNotified: true,
        guardianName: 'Chaminda Vaas Perera',
        guardianPhone: '+94 77 999 8877',
        attendanceRate: 98.2,
        mathMark: 98,
        scienceMark: 94,
        englishMark: 91,
        sinhalaMark: 89,
      },
      {
        id: 'stu-c4',
        rollNo: 4,
        admissionNo: `AC-${2026 - gradeNum}-4871`,
        name: 'Kusal Mendis Gunaratne',
        gender: 'MALE',
        status: 'LATE',
        arrivalTime: '07:44 AM',
        departureTime: null,
        parentNotified: true,
        guardianName: 'Gamini Gunaratne',
        guardianPhone: '+94 77 111 2233',
        attendanceRate: 91.2,
        mathMark: 74,
        scienceMark: 81,
        englishMark: 80,
        sinhalaMark: 76,
      },
      {
        id: 'stu-c5',
        rollNo: 5,
        admissionNo: `AC-${2026 - gradeNum}-4920`,
        name: 'Thilina Bandara',
        gender: 'MALE',
        status: 'ABSENT',
        arrivalTime: null,
        departureTime: null,
        parentNotified: true,
        guardianName: 'Upul Bandara',
        guardianPhone: '+94 72 333 4455',
        attendanceRate: 88.5,
        mathMark: 66,
        scienceMark: 70,
        englishMark: 72,
        sinhalaMark: 68,
      },
      {
        id: 'stu-c6',
        rollNo: 6,
        admissionNo: `AC-${2026 - gradeNum}-4912`,
        name: 'Sahan Wijesinghe',
        gender: 'MALE',
        status: 'PRESENT',
        arrivalTime: '07:22 AM',
        departureTime: '01:40 PM',
        parentNotified: true,
        guardianName: 'Priyantha Wijesinghe',
        guardianPhone: '+94 76 444 5566',
        attendanceRate: 97.1,
        mathMark: 88,
        scienceMark: 86,
        englishMark: 85,
        sinhalaMark: 90,
      },
      {
        id: 'stu-c7',
        rollNo: 7,
        admissionNo: `AC-${2026 - gradeNum}-4899`,
        name: 'Kevin Fernando',
        gender: 'MALE',
        status: 'PRESENT',
        arrivalTime: '07:25 AM',
        departureTime: null,
        parentNotified: true,
        guardianName: 'Rohan Fernando',
        guardianPhone: '+94 75 555 6677',
        attendanceRate: 93.4,
        mathMark: 79,
        scienceMark: 83,
        englishMark: 82,
        sinhalaMark: 80,
      },
      {
        id: 'stu-c8',
        rollNo: 8,
        admissionNo: `AC-${2026 - gradeNum}-4933`,
        name: 'Nethmina Alwis',
        gender: 'MALE',
        status: 'PRESENT',
        arrivalTime: '07:29 AM',
        departureTime: '01:42 PM',
        parentNotified: true,
        guardianName: 'Sarath Alwis',
        guardianPhone: '+94 70 666 7788',
        attendanceRate: 95.0,
        mathMark: 84,
        scienceMark: 87,
        englishMark: 86,
        sinhalaMark: 85,
      },
    ];
    // Deterministic class-specific offset so sections show distinct student order & scores
    const seed = classId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const offset = seed % baseStudents.length;
    const rotated = [...baseStudents.slice(offset), ...baseStudents.slice(0, offset)];
    return rotated.map((student, idx) => ({
      ...student,
      id: `${classId}-stu-${idx + 1}`,
      rollNo: idx + 1,
      mathMark: Math.min(99, Math.max(55, student.mathMark + ((seed + idx) % 7) - 3)),
      scienceMark: Math.min(99, Math.max(55, student.scienceMark + ((seed + idx * 2) % 7) - 3)),
    }));
  };

  const classStudents = useMemo(() => {
    if (!activeClassData || !activeGradeNum) return [];
    return studentsByClass[activeClassData.id] || getDefaultClassStudents(activeClassData.id, activeGradeNum);
  }, [activeClassData, activeGradeNum, studentsByClass]);

  // Students Tab Search State
  const [rosterSearch, setRosterSearch] = useState('');

  const filteredRosterStudents = useMemo(() => {
    if (!rosterSearch.trim()) return classStudents;
    const q = rosterSearch.toLowerCase();
    return classStudents.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.admissionNo.toLowerCase().includes(q) ||
        String(s.rollNo).includes(q) ||
        s.guardianName.toLowerCase().includes(q)
    );
  }, [classStudents, rosterSearch]);

  const handleOpenEdit = (cls: ClassroomItem) => {
    setEditingClass(cls);
    setEditName(cls.name);
    setEditTeacher(cls.classTeacher);
    setEditCapacity(cls.studentCount);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClass || !activeGradeNum) return;

    const currentList = classDataByGrade[activeGradeNum] || getClassroomsForGrade(activeGradeNum);
    const updated = currentList.map((c) =>
      c.id === editingClass.id
        ? {
          ...c,
          name: editName.trim() || c.name,
          classTeacher: editTeacher.trim() || c.classTeacher,
          studentCount: editCapacity,
        }
        : c
    );

    setClassDataByGrade((prev) => ({ ...prev, [activeGradeNum]: updated }));
    setToastMessage(`Classroom "${editName}" updated successfully.`);
    setEditingClass(null);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleConfirmDelete = () => {
    if (!classToDelete || !activeGradeNum) return;

    const currentList = classDataByGrade[activeGradeNum] || getClassroomsForGrade(activeGradeNum);
    const updated = currentList.filter((c) => c.id !== classToDelete.id);

    setClassDataByGrade((prev) => ({ ...prev, [activeGradeNum]: updated }));
    setToastMessage(`Classroom "${classToDelete.name}" removed.`);
    setClassToDelete(null);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleManageClass = (cls: ClassroomItem) => {
    setLocalClass(cls.id);
    setActiveClassTab('attendance');
    if (activeDivisionData && activeGradeNum) {
      router.push(`/academics?division=${activeDivisionData.id}&grade=${activeGradeNum}&class=${cls.id}`);
    }
  };

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim() || !newNoticeContent.trim() || !activeClassData) return;

    const newNotice = {
      id: `cn-${Date.now()}`,
      title: newNoticeTitle.trim(),
      content: newNoticeContent.trim(),
      author: 'Class Teacher',
      date: 'Just now',
      deliveredCount: activeClassData.studentCount,
    };

    setClassNotices([newNotice, ...classNotices]);
    setShowNoticeModal(false);
    setNewNoticeTitle('');
    setNewNoticeContent('');
    setToastMessage(`Notice posted! Push notification delivered to all ${activeClassData.studentCount} parents.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSaveClassSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClassData || !activeGradeNum) return;

    const currentList = classDataByGrade[activeGradeNum] || getClassroomsForGrade(activeGradeNum);
    const updated = currentList.map((c) =>
      c.id === activeClassData.id
        ? {
          ...c,
          classTeacher: settingsTeacher,
          studentCount: settingsCapacity,
          room: settingsRoom,
        }
        : c
    );

    setClassDataByGrade((prev) => ({ ...prev, [activeGradeNum]: updated }));
    setToastMessage(`Classroom settings saved for ${activeClassData.name}.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveAttendanceAdjustment = () => {
    if (!studentToAdjust || !activeClassData) return;

    const updatedRoster = classStudents.map((s) =>
      s.id === studentToAdjust.id
        ? {
            ...s,
            status: adjustedStatus,
            arrivalTime: adjustedStatus === 'ABSENT' ? null : s.arrivalTime || '07:30 AM',
          }
        : s
    );
    setStudentsByClass((prev) => ({ ...prev, [activeClassData.id]: updatedRoster }));
    setToastMessage(`Attendance adjusted for ${studentToAdjust.name}. Parent app notified.`);
    setStudentToAdjust(null);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header and Integrated Navigation */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            {/* Top row: Google Material 3 Pill Back Button + Breadcrumbs Path */}
            {activeDivisionData && (
              <div className="flex items-center gap-1.5 mb-3">
                <Link
                  href={
                    activeClassData
                      ? `/academics?division=${activeDivisionData.id}&grade=${activeGradeNum}`
                      : activeGradeNum
                        ? `/academics?division=${activeDivisionData.id}`
                        : '/academics'
                  }
                  onClick={() => {
                    if (activeClassData) {
                      setLocalClass(null);
                    } else if (activeGradeNum) {
                      setLocalGrade(null);
                    } else {
                      setLocalDivision(null);
                    }
                  }}
                  className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#e2e7ee] text-xs font-medium text-[#444746] hover:text-[#041e49] hover:bg-[#d3e3fd] hover:border-[#c2d7fa] transition-all shadow-[0_1px_2px_rgba(60,64,67,0.06)] cursor-pointer select-none"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#444746] group-hover:text-[#041e49] group-hover:-translate-x-0.5 transition-all"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Back</span>
                </Link>

                {/* Path placed right next to Back button styled as a matching pill container */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#e2e7ee] text-xs font-medium text-[#444746] shadow-[0_1px_2px_rgba(60,64,67,0.06)]">
                  <Link
                    href="/academics"
                    onClick={() => {
                      setLocalDivision(null);
                      setLocalGrade(null);
                      setLocalClass(null);
                    }}
                    className="hover:text-[#0b57d0] transition-colors"
                  >
                    Manage Classes
                  </Link>

                  <span className="text-[#c4c7c5]">/</span>
                  <Link
                    href={`/academics?division=${activeDivisionData.id}`}
                    onClick={() => {
                      setLocalGrade(null);
                      setLocalClass(null);
                    }}
                    className={`hover:text-[#0b57d0] transition-colors ${!activeGradeNum ? 'text-[#1f1f1f] font-semibold' : ''
                      }`}
                  >
                    {activeDivisionData.name}
                  </Link>

                  {activeGradeNum && (
                    <>
                      <span className="text-[#c4c7c5]">/</span>
                      <Link
                        href={`/academics?division=${activeDivisionData.id}&grade=${activeGradeNum}`}
                        onClick={() => setLocalClass(null)}
                        className={`hover:text-[#0b57d0] transition-colors ${!activeClassData ? 'text-[#1f1f1f] font-semibold' : ''
                          }`}
                      >
                        Grade {formatGrade(activeGradeNum)}
                      </Link>
                    </>
                  )}

                  {activeClassData && (
                    <>
                      <span className="text-[#c4c7c5]">/</span>
                      <span className="text-[#1f1f1f] font-semibold">
                        {activeClassData.name}
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}

            <h1 className={`text-[26px] font-medium text-[#1f1f1f] tracking-tight ${activeDivisionData ? 'mt-3.5' : ''}`}>
              {!activeDivisionData
                ? 'Manage Classes'
                : !activeGradeNum
                  ? `${activeDivisionData.name} Division`
                  : !activeClassData
                    ? `Grade ${formatGrade(activeGradeNum)} Classes`
                    : `Class ${activeClassData.name}`}
            </h1>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* LEVEL 1: Division Cards (Primary, Secondary, Tertiary)                    */}
      {/* ========================================================================= */}
      {!activeDivisionData && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DIVISIONS.map((div) => (
            <Link
              key={div.id}
              href={`/academics?division=${div.id}`}
              onClick={() => {
                setLocalDivision(div.id);
                setLocalGrade(null);
              }}
              className="bg-white border border-[#e2e7ee] rounded-3xl p-6 shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] hover:border-[#d3e3fd] hover:shadow-[0_4px_12px_0_rgba(60,64,67,0.1)] hover:-translate-y-0.5 cursor-pointer transition-all duration-200 flex flex-col justify-between group block text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${div.badgeColor}`}>
                    {div.gradesSpan}
                  </span>
                  <div
                    className={`w-11 h-11 rounded-2xl ${div.iconBg} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    <svg className={`w-5 h-5 ${div.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                </div>

                <h2 className="text-xl font-medium text-[#1f1f1f] group-hover:text-[#0b57d0] transition-colors">
                  {div.name}
                </h2>
              </div>

              <div className="pt-4 mt-6 border-t border-[#eff3f8] flex items-center justify-between">
                <div className="text-xs text-[#444746]">
                  <strong className="text-[#1f1f1f] font-medium">{div.grades.length} Grades</strong> •{' '}
                  {div.classCount} Classes
                </div>
                <span className="text-xs font-medium text-[#041e49] bg-[#d3e3fd]/60 group-hover:bg-[#d3e3fd] px-3 py-1 rounded-full flex items-center gap-1 transition-colors">
                  <span>View Grades</span>
                  <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* ========================================================================= */}
      {/* LEVEL 2: Grades Cards of Selected Division                                */}
      {/* ========================================================================= */}
      {activeDivisionData && !activeGradeNum && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeDivisionData.grades.map((grade) => {
            const classCount = grade >= 12 ? 4 : 6;
            const formattedGrade = formatGrade(grade);

            return (
              <Link
                key={grade}
                href={`/academics?division=${activeDivisionData.id}&grade=${grade}`}
                onClick={() => setLocalGrade(grade)}
                className="bg-white border border-[#e2e7ee] rounded-3xl p-6 shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] hover:border-[#d3e3fd] hover:shadow-[0_4px_12px_0_rgba(60,64,67,0.1)] hover:-translate-y-0.5 cursor-pointer transition-all duration-200 flex flex-col justify-between group block text-left"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-medium text-[#1f1f1f] group-hover:text-[#0b57d0] transition-colors">
                      Grade {formattedGrade}
                    </h3>
                    <div className="w-9 h-9 rounded-2xl bg-[#f0f4f9] group-hover:bg-[#d3e3fd] flex items-center justify-center transition-colors">
                      <svg
                        className="w-4 h-4 text-[#444746] group-hover:text-[#041e49] group-hover:translate-x-0.5 transition-all"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-[#eff3f8] flex items-center justify-between text-xs">
                  <div className="text-[#444746]">
                    <strong className="text-[#1f1f1f] font-medium">{classCount} Classes</strong> •{' '}
                    {classCount * 40} Students
                  </div>
                  <span className="text-xs font-medium text-[#041e49] bg-[#d3e3fd]/60 group-hover:bg-[#d3e3fd] px-3 py-1 rounded-full flex items-center gap-1 transition-colors">
                    <span>Manage Classes</span>
                    <span>→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* ========================================================================= */}
      {/* LEVEL 3: Classrooms Inside Selected Grade (01 - A, 01 - B, etc.)          */}
      {/* ========================================================================= */}
      {activeDivisionData && activeGradeNum && !activeClassData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentGradeClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white border border-[#e2e7ee] rounded-2xl p-5 shadow-none hover:border-[#0b57d0]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <Link
                    href={`/academics?division=${activeDivisionData.id}&grade=${activeGradeNum}&class=${cls.id}`}
                    onClick={() => handleManageClass(cls)}
                    className="inline-flex items-center px-3 py-1 rounded-lg bg-[#d3e3fd] text-[#041e49] font-semibold text-sm border border-[#c2d7fa] tracking-tight hover:bg-[#c2d7fa] transition-colors cursor-pointer"
                  >
                    {cls.name}
                  </Link>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
                    Active
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#444746]">
                    <span>Class Teacher:</span>
                    <span className="font-medium text-[#1f1f1f]">{cls.classTeacher}</span>
                  </div>

                  <div className="flex items-center justify-between text-[#444746]">
                    <span>Capacity:</span>
                    <span className="font-medium text-[#1f1f1f]">{cls.studentCount} Students</span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions: Manage + Edit + Delete */}
              <div className="pt-4 mt-5 border-t border-[#eff3f8] flex items-center gap-2">
                <Link
                  href={`/academics?division=${activeDivisionData.id}&grade=${activeGradeNum}&class=${cls.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleManageClass(cls);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[#0b57d0] text-white text-xs font-medium hover:bg-[#0842a0] transition-colors shadow-none select-none cursor-pointer"
                >
                  <span>Manage</span>
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenEdit(cls);
                  }}
                  title={`Edit ${cls.name}`}
                  className="w-8 h-8 rounded-full border border-[#e2e7ee] hover:border-[#0b57d0] hover:text-[#0b57d0] hover:bg-[#d3e3fd] flex items-center justify-center text-[#444746] transition-colors select-none cursor-pointer flex-shrink-0"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setClassToDelete(cls);
                  }}
                  title={`Delete ${cls.name}`}
                  className="w-8 h-8 rounded-full border border-[#e2e7ee] hover:border-[#f28b82] hover:text-[#c5221f] hover:bg-[#fce8e6] flex items-center justify-center text-[#444746] transition-colors select-none cursor-pointer flex-shrink-0"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ========================================================================= */}
      {/* LEVEL 4: Inside Class Workspace (Attendance, Grades, Notices, Students, Settings) */}
      {/* ========================================================================= */}
      {activeDivisionData && activeGradeNum && activeClassData && (
        <div className="space-y-6">
          {/* Top Navigation Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(
              [
                {
                  id: 'attendance',
                  label: 'Attendance',
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  ),
                },
                {
                  id: 'grades',
                  label: 'Grades',
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  ),
                },
                {
                  id: 'notices',
                  label: 'Notices',
                  badge: classNotices.length,
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  ),
                },
                {
                  id: 'students',
                  label: 'Students',
                  badge: classStudents.length,
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ),
                },
                {
                  id: 'settings',
                  label: 'Class Settings',
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                },
              ] satisfies Array<{
                id: 'attendance' | 'grades' | 'notices' | 'students' | 'settings';
                label: string;
                badge?: number;
                icon: React.ReactNode;
              }>
            ).map((tab) => {
              const isActive = activeClassTab === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveClassTab(tab.id)}
                  className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-xs sm:text-sm transition-all cursor-pointer select-none border ${isActive
                    ? 'bg-[#0b57d0] text-white border-[#0b57d0] shadow-sm'
                    : 'bg-white text-[#444746] border-[#e2e7ee] hover:bg-[#f0f4f9] hover:text-[#1f1f1f] hover:border-[#c6c8cc]'
                    }`}
                >
                  <span className={`transition-colors ${isActive ? 'text-white' : 'text-[#444746] group-hover:text-[#1f1f1f]'}`}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-semibold transition-colors ${isActive
                        ? 'bg-white/25 text-white'
                        : 'bg-[#f0f4f9] text-[#444746] group-hover:bg-[#e8eaed] group-hover:text-[#1f1f1f]'
                        }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ===================================================================== */}
          {/* TAB 1: ATTENDANCE (Default Selected)                                  */}
          {/* ===================================================================== */}
          {activeClassTab === 'attendance' && (
            <div className="space-y-5">
              {/* Daily Attendance Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-[#e2e7ee] rounded-2xl p-4 flex items-center justify-between shadow-none">
                  <div>
                    <span className="text-xs text-[#444746]">Present Today</span>
                    <div className="text-[26px] font-medium text-[#1f1f1f] tracking-tight mt-1">
                      7 <span className="text-xs text-[#444746]">/ 8 Students</span>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
                    87.5% Rate
                  </span>
                </div>

                <div className="bg-white border border-[#e2e7ee] rounded-2xl p-4 flex items-center justify-between shadow-none">
                  <div>
                    <span className="text-xs text-[#444746]">Absent Today</span>
                    <div className="text-2xl font-normal text-[#c5221f] mt-1">1</div>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]">
                    Push Alert Sent
                  </span>
                </div>

                <div className="bg-white border border-[#e2e7ee] rounded-2xl p-4 flex items-center justify-between shadow-none">
                  <div>
                    <span className="text-xs text-[#444746]">Late Arrivals</span>
                    <div className="text-2xl font-normal text-[#b06000] mt-1">1</div>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#fef7e0] text-[#b06000] border border-[#feefc3]">
                    07:44 AM Scan
                  </span>
                </div>
              </div>

              {/* Filter / Search Bar */}
              <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] flex flex-col md:flex-row items-center justify-between gap-4 shadow-none">
                <div className="relative w-full md:max-w-xl flex-1">
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search by student name or roll #..."
                    className="w-full pl-9 pr-4 py-2 text-xs bg-[#f0f4f9] border border-transparent rounded-full text-[#1f1f1f] placeholder-[#747775] focus:bg-white focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20 transition-all"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-[#444746] absolute left-3 top-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-[#444746] font-medium">Date:</span>
                  <input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="px-3 py-1.5 text-xs bg-[#f0f4f9] border border-[#e2e7ee] rounded-full text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] cursor-pointer"
                  />
                </div>
              </div>

              {/* Attendance Register Table */}
              <div className="bg-white border border-[#e2e7ee] rounded-2xl overflow-hidden shadow-none">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#f8fafd] border-b border-[#e2e7ee] text-[#444746] font-medium">
                      <tr>
                        <th className="px-5 py-3">Roll #</th>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3">Admission No</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Arrival Time</th>
                        <th className="px-4 py-3">Departure Time</th>
                        <th className="px-5 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eff3f8]">
                      {classStudents
                        .filter(
                          (s) =>
                            studentSearch === '' ||
                            s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
                            String(s.rollNo).includes(studentSearch)
                        )
                        .map((stu) => (
                          <tr key={stu.id} className="hover:bg-[#f0f4f9]/80 transition-colors">
                            <td className="px-5 py-3.5 font-mono text-[#444746]">
                              #{String(stu.rollNo).padStart(2, '0')}
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[#1f1f1f]">
                              {stu.name}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-[#444746]">
                              {stu.admissionNo}
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="inline-flex items-center gap-1.5 flex-wrap">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${stu.status === 'PRESENT' || stu.status === 'LATE'
                                    ? 'bg-[#e6f4ea] text-[#137333] border border-[#ceead6]'
                                    : 'bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]'
                                    }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${stu.status === 'PRESENT' || stu.status === 'LATE'
                                      ? 'bg-[#137333]'
                                      : 'bg-[#c5221f]'
                                      }`}
                                  />
                                  {stu.status === 'PRESENT' || stu.status === 'LATE'
                                    ? 'Present'
                                    : 'Absent'}
                                </span>
                                {stu.status === 'LATE' && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#fef7e0] text-[#b06000] border border-[#feefc3]">
                                    Late
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              {stu.arrivalTime ? (
                                <span className="inline-flex items-center gap-1.5 font-mono text-[#1f1f1f]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#137333]" />
                                  {stu.arrivalTime}
                                </span>
                              ) : (
                                <span className="text-[#9aa0a6] font-mono">--:--</span>
                              )}
                            </td>
                            <td className="px-4 py-3.5">
                              {stu.departureTime ? (
                                <span className="inline-flex items-center gap-1.5 font-mono text-[#1f1f1f]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#137333]" />
                                  {stu.departureTime}
                                </span>
                              ) : (
                                <span className="text-[#9aa0a6] font-mono">--:--</span>
                              )}
                            </td>

                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setStudentToAdjust(stu);
                                  setAdjustedStatus(stu.status);
                                }}
                                title="Adjust Attendance"
                                className="w-7 h-7 inline-flex items-center justify-center rounded-full border border-[#e2e7ee] hover:border-[#0b57d0] hover:text-[#0b57d0] hover:bg-[#d3e3fd] text-[#444746] transition-colors"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 2: GRADES                                                         */}
          {/* ===================================================================== */}
          {activeClassTab === 'grades' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-[#e2e7ee] rounded-2xl p-4 shadow-none">
                  <span className="text-xs text-[#444746]">Class Average</span>
                  <div className="text-[26px] font-medium text-[#1f1f1f] tracking-tight mt-1">84.8%</div>
                  <span className="text-[11px] text-[#137333] mt-1 block">Term 1 Evaluation</span>
                </div>
                <div className="bg-white border border-[#e2e7ee] rounded-2xl p-4 shadow-none">
                  <span className="text-xs text-[#444746]">Highest Overall Score</span>
                  <div className="text-2xl font-normal text-[#0b57d0] mt-1">98%</div>
                  <span className="text-[11px] text-[#444746] mt-1 block">Ravindu Vaas Perera (Math)</span>
                </div>
                <div className="bg-white border border-[#e2e7ee] rounded-2xl p-4 shadow-none">
                  <span className="text-xs text-[#444746]">Pass Rate</span>
                  <div className="text-2xl font-normal text-[#137333] mt-1">100%</div>
                  <span className="text-[11px] text-[#444746] mt-1 block">All students above threshold</span>
                </div>
              </div>

              {/* Exam Marks Table */}
              <div className="bg-white border border-[#e2e7ee] rounded-2xl overflow-hidden shadow-none">
                <div className="p-4 border-b border-[#e2e7ee] flex items-center justify-between">
                  <h3 className="text-sm font-medium text-[#1f1f1f]">
                    Term 1 Subject Exam Marks ({activeClassData.name})
                  </h3>
                  <span className="text-xs text-[#444746]">Academic Year 2026</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#f8fafd] border-b border-[#e2e7ee] text-[#444746] font-medium">
                      <tr>
                        <th className="px-5 py-3">Roll #</th>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3 text-center">Mathematics</th>
                        <th className="px-4 py-3 text-center">Science & Health</th>
                        <th className="px-4 py-3 text-center">English Language</th>
                        <th className="px-4 py-3 text-center">Sinhala Language</th>
                        <th className="px-4 py-3 text-center">Average %</th>
                        <th className="px-5 py-3 text-right">Rank</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eff3f8]">
                      {classStudents.map((stu, idx) => {
                        const avg = Math.round((stu.mathMark + stu.scienceMark + stu.englishMark + stu.sinhalaMark) / 4);
                        return (
                          <tr key={stu.id} className="hover:bg-[#f0f4f9]/80 transition-colors">
                            <td className="px-5 py-3.5 font-mono text-[#444746]">
                              #{String(stu.rollNo).padStart(2, '0')}
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[#1f1f1f]">{stu.name}</td>
                            <td className="px-4 py-3.5 text-center font-mono">
                              <span className="px-2 py-0.5 rounded bg-[#f0f4f9] font-medium text-[#1f1f1f]">
                                {stu.mathMark}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-center font-mono">
                              <span className="px-2 py-0.5 rounded bg-[#f0f4f9] font-medium text-[#1f1f1f]">
                                {stu.scienceMark}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-center font-mono">
                              <span className="px-2 py-0.5 rounded bg-[#f0f4f9] font-medium text-[#1f1f1f]">
                                {stu.englishMark}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-center font-mono">
                              <span className="px-2 py-0.5 rounded bg-[#f0f4f9] font-medium text-[#1f1f1f]">
                                {stu.sinhalaMark}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-center font-medium text-[#0b57d0] font-mono">
                              {avg}%
                            </td>
                            <td className="px-5 py-3.5 text-right font-medium text-[#444746]">
                              #{idx + 1}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 3: NOTICES                                                        */}
          {/* ===================================================================== */}
          {activeClassTab === 'notices' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowNoticeModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0] transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Post Class Notice</span>
                </button>
              </div>

              <div className="space-y-3">
                {classNotices.map((n) => (
                  <div
                    key={n.id}
                    className="bg-white border border-[#e2e7ee] rounded-2xl p-5 shadow-none space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium text-[#1f1f1f]">{n.title}</h4>
                      <span className="text-[11px] text-[#444746]">{n.date}</span>
                    </div>
                    <p className="text-xs text-[#444746] leading-relaxed">{n.content}</p>
                    <div className="pt-2 flex items-center justify-between text-[11px] text-[#444746]">
                      <span>Author: {n.author}</span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#d3e3fd] text-[#041e49] font-medium">
                        <span>Delivered to {n.deliveredCount} parent accounts</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 4: STUDENTS                                                       */}
          {/* ===================================================================== */}
          {activeClassTab === 'students' && (
            <div className="space-y-4">
              {/* Search Bar for Enrolled Students */}
              <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] flex flex-col md:flex-row items-center justify-between gap-4 shadow-none">
                <div className="relative w-full md:max-w-xl flex-1">
                  <input
                    type="text"
                    value={rosterSearch}
                    onChange={(e) => setRosterSearch(e.target.value)}
                    placeholder="Search enrolled students by name, roll # or admission no..."
                    className="w-full pl-9 pr-4 py-2 text-xs bg-[#f0f4f9] border border-transparent rounded-full text-[#1f1f1f] placeholder-[#747775] focus:bg-white focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20 transition-all"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-[#444746] absolute left-3 top-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                <div className="text-xs text-[#444746] font-medium hidden sm:block flex-shrink-0">
                  {filteredRosterStudents.length} {filteredRosterStudents.length === 1 ? 'Student' : 'Students'}
                </div>
              </div>

              <div className="bg-white border border-[#e2e7ee] rounded-2xl overflow-hidden shadow-none">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#f8fafd] border-b border-[#e2e7ee] text-[#444746] font-medium">
                      <tr>
                        <th className="px-5 py-3">Roll #</th>
                        <th className="px-4 py-3">Admission No</th>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3">Gender</th>
                        <th className="px-4 py-3">Primary Guardian</th>
                        <th className="px-4 py-3">Contact Phone</th>
                        <th className="px-4 py-3 text-center">Attendance Rate</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eff3f8]">
                      {filteredRosterStudents.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-5 py-8 text-center text-xs text-[#444746]">
                            No enrolled students found matching &quot;{rosterSearch}&quot;
                          </td>
                        </tr>
                      ) : (
                        filteredRosterStudents.map((stu) => (
                          <tr key={stu.id} className="hover:bg-[#f0f4f9]/80 transition-colors">
                            <td className="px-5 py-3.5 font-mono text-[#444746]">
                              #{String(stu.rollNo).padStart(2, '0')}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-[#444746]">
                              {stu.admissionNo}
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[#1f1f1f]">{stu.name}</td>
                            <td className="px-4 py-3.5 text-[#444746]">{stu.gender}</td>
                            <td className="px-4 py-3.5 text-[#1f1f1f]">{stu.guardianName}</td>
                            <td className="px-4 py-3.5 font-mono text-[#444746]">{stu.guardianPhone}</td>
                            <td className="px-4 py-3.5 text-center font-mono font-medium text-[#137333]">
                              {stu.attendanceRate}%
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <Link
                                href={`/academics/students/${stu.admissionNo}`}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#0b57d0] bg-[#d3e3fd] hover:bg-[#c2d7fa] hover:text-[#1557b0] rounded-full transition-colors cursor-pointer select-none"
                              >
                                <span>View</span>
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </Link>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 5: CLASS SETTINGS                                                 */}
          {/* ===================================================================== */}
          {activeClassTab === 'settings' && (
              <div className="bg-white border border-[#e2e7ee] rounded-2xl p-6 md:p-8 shadow-none w-full space-y-6">
                <div>
                  <h3 className="text-base font-semibold text-[#1f1f1f]">Classroom Configuration</h3>
                  <p className="text-xs text-[#444746] mt-0.5">
                    Manage assigned teacher, classroom capacity, and section properties.
                  </p>
                </div>

                  <form onSubmit={handleSaveClassSettings} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-[#444746] mb-1.5">
                          Class Section Name
                        </label>
                        <input
                          type="text"
                          value={activeClassData.name}
                          disabled
                          className="w-full px-4 py-2.5 text-xs bg-[#f0f4f9] border border-[#e2e7ee] rounded-xl text-[#444746] cursor-not-allowed font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#444746] mb-1.5">
                          Assigned Class Teacher
                        </label>
                        <select
                          value={settingsTeacher}
                          onChange={(e) => setSettingsTeacher(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                        >
                          <option value="Mrs. Sujatha Perera">Mrs. Sujatha Perera (Primary Section Head)</option>
                          <option value="Mr. Bandara Dissanayake">Mr. Bandara Dissanayake (Middle School Coordinator)</option>
                          <option value="Mrs. Kanthi Wickrama">Mrs. Kanthi Wickrama (Senior Teacher)</option>
                          <option value="Dr. Athula Senaratne">Dr. Athula Senaratne (A/L Science Head)</option>
                          <option value="Mrs. Nirmala Fernando">Mrs. Nirmala Fernando (Junior Section)</option>
                          <option value="Mr. Rohan Kulatunga">Mr. Rohan Kulatunga (Physical Education Head)</option>
                        </select>
                      </div>

                        <div>
                            <label className="block text-xs font-medium text-[#444746] mb-1.5">
                              Assigned Room / Hall
                            </label>
                            <input
                              type="text"
                              value={settingsRoom}
                              onChange={(e) => setSettingsRoom(e.target.value)}
                              className="w-full px-4 py-2.5 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-[#444746] mb-1.5">
                              Maximum Student Capacity
                            </label>
                            <input
                              type="number"
                              min="1"
                              max="60"
                              value={settingsCapacity}
                              onChange={(e) => setSettingsCapacity(parseInt(e.target.value, 10) || 0)}
                              className="w-full px-4 py-2.5 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                            />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-medium text-[#444746] mb-1.5">
                            Instruction Medium
                          </label>
                          <select
                            value={settingsMedium}
                            onChange={(e) => setSettingsMedium(e.target.value)}
                            className="w-full px-4 py-2.5 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                          >
                            <option value="Sinhala Medium">Sinhala Medium</option>
                            <option value="English Medium">English Medium</option>
                            <option value="Tamil Medium">Tamil Medium</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#eff3f8] flex justify-end">
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0] transition-colors cursor-pointer"
                        >
                          Save Class Settings
                        </button>
                      </div>
                  </form>
              </div>
          )}
            </div>
          )}

          {/* Post Notice Modal */}
          {showNoticeModal && (
            <div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setShowNoticeModal(false);
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                className="bg-white rounded-3xl max-w-md w-full p-6 shadow-google-modal border border-[#e2e7ee]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
                  <h2 className="text-lg font-normal text-[#1f1f1f]">Post Notice to {activeClassData?.name}</h2>
                  <button
                    onClick={() => setShowNoticeModal(false)}
                    className="p-1 rounded-full text-[#444746] hover:bg-[#e2e7ee]"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleCreateNotice} className="space-y-4 mt-4">
                  <div>
                    <label className="block text-xs font-medium text-[#444746] mb-1">Notice Title *</label>
                    <input
                      type="text"
                      value={newNoticeTitle}
                      onChange={(e) => setNewNoticeTitle(e.target.value)}
                      placeholder="e.g., Science Book Submission Reminder"
                      className="w-full px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#444746] mb-1">Notice Content *</label>
                    <textarea
                      rows={4}
                      value={newNoticeContent}
                      onChange={(e) => setNewNoticeContent(e.target.value)}
                      placeholder="Type the message for parents and students..."
                      className="w-full px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20 resize-none"
                      required
                    />
                  </div>

                  <div className="pt-4 border-t border-[#e2e7ee] flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowNoticeModal(false)}
                      className="px-5 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                    >
                      Send Push Notification
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Adjust Attendance Modal */}
          {studentToAdjust && (
            <div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setStudentToAdjust(null);
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-google-modal border border-[#e2e7ee]"
              >
                <h2 className="text-lg font-normal text-[#1f1f1f]">Adjust Attendance Status</h2>
                <p className="text-xs text-[#444746] mt-1">
                  Student: <strong className="text-[#1f1f1f]">{studentToAdjust.name}</strong> (#{studentToAdjust.rollNo})
                </p>

                <div className="space-y-2 mt-4">
                  {(['PRESENT', 'LATE', 'ABSENT'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setAdjustedStatus(st)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-xs font-medium transition-colors ${adjustedStatus === st
                        ? 'border-[#0b57d0] bg-[#d3e3fd] text-[#041e49]'
                        : 'border-[#e2e7ee] hover:bg-[#f0f4f9] text-[#1f1f1f]'
                        }`}
                    >
                      <span>
                        {st === 'PRESENT' ? 'Mark Present' : st === 'LATE' ? 'Mark Late Arrival' : 'Mark Absent'}
                      </span>
                      {adjustedStatus === st && <span>✓</span>}
                    </button>
                  ))}
                </div>

                <div className="pt-5 mt-5 border-t border-[#eff3f8] flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStudentToAdjust(null)}
                    className="px-4 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveAttendanceAdjustment}
                    className="px-4 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                  >
                    Save & Notify Parent
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Toast Notification */}
          {toastMessage && (
            <div className="fixed bottom-6 right-6 z-50 p-3.5 px-4 bg-[#1f1f1f] text-white text-xs font-medium rounded-2xl shadow-lg flex items-center gap-3">
              <span>{toastMessage}</span>
              <button onClick={() => setToastMessage(null)} className="text-[#9aa0a6] hover:text-white ml-2">
                ✕
              </button>
            </div>
          )}

          {/* Edit Classroom Modal */}
          {editingClass && (
            <div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setEditingClass(null);
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                className="bg-white rounded-3xl max-w-md w-full p-6 shadow-google-modal border border-[#e2e7ee]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
                  <h2 className="text-lg font-normal text-[#1f1f1f]">Edit Classroom</h2>
                  <button
                    onClick={() => setEditingClass(null)}
                    className="p-1 rounded-full text-[#444746] hover:bg-[#e2e7ee]"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSaveEdit} className="space-y-4 mt-4">
                  <div>
                    <label className="block text-xs font-medium text-[#444746] mb-1">Class Section Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#444746] mb-1">Class Teacher</label>
                    <input
                      type="text"
                      value={editTeacher}
                      onChange={(e) => setEditTeacher(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#444746] mb-1">Student Capacity</label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      value={editCapacity}
                      onChange={(e) => setEditCapacity(parseInt(e.target.value, 10) || 0)}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                      required
                    />
                  </div>

                  <div className="pt-4 border-t border-[#e2e7ee] flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEditingClass(null)}
                      className="px-5 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {classToDelete && (
            <div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setClassToDelete(null);
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-google-modal border border-[#e2e7ee]"
              >
                <h2 className="text-lg font-normal text-[#1f1f1f]">Delete Classroom Section?</h2>
                <p className="text-xs text-[#444746] mt-2 leading-relaxed">
                  Are you sure you want to delete classroom section <strong className="text-[#1f1f1f]">{classToDelete.name}</strong>? This will unassign enrolled students from this stream.
                </p>
                <div className="pt-5 mt-5 border-t border-[#eff3f8] flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setClassToDelete(null)}
                    className="px-4 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDelete}
                    className="px-4 py-2 bg-[#c5221f] text-white text-xs font-medium rounded-full hover:bg-[#a51d1a]"
                  >
                    Delete Section
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
}

      export default function ManageClassesPage() {
  return (
      <Suspense fallback={<div className="p-8 text-center text-xs text-[#444746]">Loading classes...</div>}>
        <ManageClassesContent />
      </Suspense>
      );
}
