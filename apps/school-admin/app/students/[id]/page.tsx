'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { mockStudents } from '@/lib/mock-data/school-data';

export default function StudentProfilePage() {
  const router = useRouter();
  const params = useParams();
  const studentId = params?.id as string;
  const decodedId = decodeURIComponent(studentId || '').trim();
  const student = mockStudents.find(
    (s) =>
      s.admissionNo.toLowerCase() === decodedId.toLowerCase() ||
      s.id.toLowerCase() === decodedId.toLowerCase()
  );

  const [activeTab, setActiveTab] = useState<'attendance' | 'grades' | 'student-details' | 'guardian-details'>('attendance');
  const [selectedTerm, setSelectedTerm] = useState<'term1' | 'term2' | 'term3'>('term1');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const now = new Date();
  const [calendarYear, setCalendarYear] = useState(now.getFullYear());
  const [calendarMonth, setCalendarMonth] = useState(now.getMonth());

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarMonth((m) => m + 1);
    }
  };

  const handleTodayMonth = () => {
    const current = new Date();
    setCalendarYear(current.getFullYear());
    setCalendarMonth(current.getMonth());
  };

  if (!student) {
    return (
      <div className="bg-white rounded-2xl border border-[#dadce0] p-8 text-center space-y-4 max-w-lg mx-auto my-12">
        <h1 className="text-xl font-medium text-[#202124]">Student Not Found</h1>
        <p className="text-sm text-[#5f6368]">
          No student record matches <span className="font-mono text-[#202124]">{decodedId}</span>.
        </p>
        <Link
          href="/students"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors"
        >
          Back to Student Directory
        </Link>
      </div>
    );
  }

  // Dynamic Calendar computation for active month & year
  const firstDayOfWeek = new Date(calendarYear, calendarMonth, 1).getDay(); // 0 = Sun
  const daysInCurrentMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(calendarYear, calendarMonth, 0).getDate();

  // Days from previous month to fill the first row
  const prevMonthTrailingDays: number[] = [];
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    prevMonthTrailingDays.push(daysInPrevMonth - i);
  }

  // Days in current month with deterministic attendance simulation
  const currentMonthDays = Array.from({ length: daysInCurrentMonth }, (_, i) => {
    const day = i + 1;
    const dayOfWeek = (firstDayOfWeek + i) % 7;
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    if (isWeekend) {
      return { day, isWeekend: true, status: 'WEEKEND' as const, time: null };
    }

    // Specific deterministic data for Feb 2026
    if (calendarYear === 2026 && calendarMonth === 1) {
      if (day === 6) return { day, isWeekend: false, status: 'LATE' as const, time: '07:44 AM' };
      if (day === 17) return { day, isWeekend: false, status: 'ABSENT' as const, time: null };
      return { day, isWeekend: false, status: 'PRESENT' as const, time: `07:${10 + ((day * 3) % 15)} AM` };
    }

    // Deterministic generation for past and future months
    const seed = (day * 7 + calendarMonth * 13 + calendarYear * 3);
    if (seed % 17 === 0) {
      return { day, isWeekend: false, status: 'ABSENT' as const, time: null };
    }
    if (seed % 11 === 0) {
      return { day, isWeekend: false, status: 'LATE' as const, time: '07:46 AM' };
    }
    return { day, isWeekend: false, status: 'PRESENT' as const, time: `07:${10 + (seed % 15)} AM` };
  });

  // Calculate trailing days from next month to complete the 35 or 42 grid cells
  const totalDaysSoFar = prevMonthTrailingDays.length + currentMonthDays.length;
  const targetTotalCells = totalDaysSoFar <= 35 ? 35 : 42;
  const nextMonthLeadingDays = Array.from(
    { length: targetTotalCells - totalDaysSoFar },
    (_, i) => i + 1
  );

  // Dynamic summary stats for the active month
  const schoolDays = currentMonthDays.filter((d) => !d.isWeekend);
  const totalSchoolDays = schoolDays.length;
  const presentDaysCount = schoolDays.filter((d) => d.status === 'PRESENT').length;
  const lateDaysCount = schoolDays.filter((d) => d.status === 'LATE').length;
  const absentDaysCount = schoolDays.filter((d) => d.status === 'ABSENT').length;
  const dynamicAttendanceRate =
    totalSchoolDays > 0
      ? (((presentDaysCount + lateDaysCount) / totalSchoolDays) * 100).toFixed(1)
      : '100.0';

  // Academic marks recorded term by term
  const termMarksData = {
    term1: {
      termName: 'Term 1 Evaluation',
      status: 'Finalized',
      average: 89.8,
      rank: '3 of 42',
      division: 'Distinction (Division 1)',
      subjects: [
        { code: 'MATH-04', subject: 'Mathematics', marks: 92, maxMarks: 100, grade: 'A', classAvg: 76.5, remarks: 'Exceptional problem-solving & mental arithmetic.' },
        { code: 'SCI-04', subject: 'Science & Health', marks: 88, maxMarks: 100, grade: 'A', classAvg: 74.0, remarks: 'Thorough understanding of biological concepts.' },
        { code: 'ENG-04', subject: 'English Language', marks: 95, maxMarks: 100, grade: 'A', classAvg: 80.2, remarks: 'Exemplary grammar, reading comprehension & vocabulary.' },
        { code: 'SIN-04', subject: 'Sinhala Language', marks: 84, maxMarks: 100, grade: 'A', classAvg: 71.8, remarks: 'Strong written and oral composition.' },
        { code: 'BUD-04', subject: 'Buddhism & Ethics', marks: 90, maxMarks: 100, grade: 'A', classAvg: 82.5, remarks: 'Consistent excellence in moral and religious studies.' },
        { code: 'SOC-04', subject: 'Social Studies & History', marks: 90, maxMarks: 100, grade: 'A', classAvg: 75.0, remarks: 'Outstanding recall of historical periods & maps.' },
      ],
    },
    term2: {
      termName: 'Term 2 Mid-Term Progress',
      status: 'In Progress',
      average: 91.5,
      rank: '2 of 42',
      division: 'Distinction (Division 1)',
      subjects: [
        { code: 'MATH-04', subject: 'Mathematics', marks: 96, maxMarks: 100, grade: 'A', classAvg: 78.2, remarks: 'Perfect score on geometric constructions and fractions.' },
        { code: 'SCI-04', subject: 'Science & Health', marks: 91, maxMarks: 100, grade: 'A', classAvg: 75.5, remarks: 'Excellent laboratory experiment notebook submissions.' },
        { code: 'ENG-04', subject: 'English Language', marks: 94, maxMarks: 100, grade: 'A', classAvg: 81.0, remarks: 'Fluent presentation and creative essay writing.' },
        { code: 'SIN-04', subject: 'Sinhala Language', marks: 86, maxMarks: 100, grade: 'A', classAvg: 73.4, remarks: 'Improved grammar and reading speed.' },
        { code: 'BUD-04', subject: 'Buddhism & Ethics', marks: 92, maxMarks: 100, grade: 'A', classAvg: 84.1, remarks: 'High diligence and active participation in class.' },
        { code: 'SOC-04', subject: 'Social Studies & History', marks: 89, maxMarks: 100, grade: 'A', classAvg: 76.2, remarks: 'Good grasp of Sri Lankan geography and resources.' },
      ],
    },
    term3: {
      termName: 'Term 3 Year-End Assessment',
      status: 'Scheduled',
      average: null,
      rank: 'Pending',
      division: 'Scheduled for November 2026',
      subjects: [
        { code: 'MATH-04', subject: 'Mathematics', marks: null, maxMarks: 100, grade: '--', classAvg: null, remarks: 'Assessment scheduled for Term 3 finals.' },
        { code: 'SCI-04', subject: 'Science & Health', marks: null, maxMarks: 100, grade: '--', classAvg: null, remarks: 'Assessment scheduled for Term 3 finals.' },
        { code: 'ENG-04', subject: 'English Language', marks: null, maxMarks: 100, grade: '--', classAvg: null, remarks: 'Assessment scheduled for Term 3 finals.' },
        { code: 'SIN-04', subject: 'Sinhala Language', marks: null, maxMarks: 100, grade: '--', classAvg: null, remarks: 'Assessment scheduled for Term 3 finals.' },
        { code: 'BUD-04', subject: 'Buddhism & Ethics', marks: null, maxMarks: 100, grade: '--', classAvg: null, remarks: 'Assessment scheduled for Term 3 finals.' },
        { code: 'SOC-04', subject: 'Social Studies & History', marks: null, maxMarks: 100, grade: '--', classAvg: null, remarks: 'Assessment scheduled for Term 3 finals.' },
      ],
    },
  };

  // Student details extended fields
  const callingName = student.name.split(' ')[0] || student.name;
  const admissionDate = '11 January 2021';
  const birthCertNo = `BC-COL-${student.dob.replace(/-/g, '').substring(2, 6)}-${String(student.rollNo).padStart(2, '0')}`;
  const religion = 'Buddhism';
  const nationality = 'Sri Lankan';
  const medium = 'Sinhala Medium';
  const district = 'Colombo District';
  const permanentAddress = student.address || 'No. 45/2, Barnes Place, Colombo 07';
  const temporaryAddress = student.address || 'No. 45/2, Barnes Place, Colombo 07';
  const bloodGroup = 'O+ Positive';
  const allergies = 'Peanuts (Mild sensitivity — avoid nuts in canteen)';
  const diseases = 'None recorded • Fit for all physical education and athletics';

  return (
    <div className="space-y-6">
      {/* Top row: Google Material 3 Pill Back Button + Breadcrumbs Path */}
      <div className="flex items-center gap-1.5 mb-2">
        <button
          type="button"
          onClick={() => {
            if (typeof window !== 'undefined' && window.history.length > 1) {
              router.back();
            } else {
              router.push('/academics');
            }
          }}
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#dadce0] text-xs font-medium text-[#5f6368] hover:text-[#1a73e8] hover:bg-[#e8f0fe] hover:border-[#d2e3fc] transition-all shadow-none cursor-pointer select-none"
        >
          <svg
            className="w-3.5 h-3.5 text-[#5f6368] group-hover:text-[#1a73e8] group-hover:-translate-x-0.5 transition-all"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back</span>
        </button>

        {/* Path placed right next to Back button styled as a matching pill container */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#dadce0] text-xs font-medium text-[#5f6368] shadow-none">
          <Link href="/academics" className="hover:text-[#1a73e8] transition-colors">
            Manage Classes
          </Link>
          <span className="text-[#dadce0]">/</span>
          <span className="text-[#5f6368] font-medium">Classroom {student.section}</span>
          <span className="text-[#dadce0]">/</span>
          <span className="text-[#202124] font-medium font-mono">{student.admissionNo}</span>
        </div>
      </div>

      {/* Student Banner */}
      <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center font-medium text-2xl border border-[#d2e3fc] flex-shrink-0">
            {student.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#202124] tracking-tight">{student.name}</h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5f6368]">
              <span className="font-mono bg-[#f1f3f4] px-2.5 py-0.5 rounded-full border border-[#dadce0]">
                {student.admissionNo}
              </span>
              <span>•</span>
              <span>Roll #{student.rollNo}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setToastMessage(`Report card summary prepared for ${student.name}.`);
              setTimeout(() => setToastMessage(null), 3500);
            }}
            className="px-5 py-2.5 bg-[#1a73e8] text-white text-xs font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
          >
            Download Report
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage(null)}
            className="text-[#1a73e8] hover:opacity-75"
          >
            ✕
          </button>
        </div>
      )}

      {/* Metrics Row (Compact Stat Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {/* Card 1: Attendance */}
        <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-none flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#5f6368]">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
              Overall Attendance
            </span>
            <span className="w-7 h-7 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
          </div>
          <div className="text-2xl font-semibold text-[#202124] my-1 tracking-tight">
            {student.attendanceRate}%
          </div>
          <div className="flex items-center justify-between text-xs text-[#5f6368] mt-1 pt-2 border-t border-[#f1f3f4]">
            <span className="text-[11px] text-[#5f6368]">96 / 100 school days</span>
            <span className="text-[11px] font-medium text-[#137333] flex items-center gap-0.5">
              <span>↑</span>
              <span>Above avg (92.8%)</span>
            </span>
          </div>
        </div>

        {/* Card 2: Academic Average */}
        <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-none flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#5f6368]">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
              Term 1 Overall Average
            </span>
            <span className="w-7 h-7 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
            </span>
          </div>
          <div className="text-2xl font-semibold text-[#202124] my-1 tracking-tight">
            89.8%
          </div>
          <div className="flex items-center justify-between text-xs text-[#5f6368] mt-1 pt-2 border-t border-[#f1f3f4]">
            <span className="text-[11px] text-[#5f6368]">Grade A Distinction</span>
            <span className="text-[11px] font-medium text-[#1a73e8]">Rank: 3 of 42</span>
          </div>
        </div>

        {/* Card 3: Today's Roll Call */}
        <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-none flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#5f6368]">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
              Today&apos;s Roll Call
            </span>
            <span className="w-7 h-7 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="text-2xl font-semibold text-[#137333] my-1 tracking-tight flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#137333]" />
            <span>{student.todayStatus}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-[#5f6368] mt-1 pt-2 border-t border-[#f1f3f4]">
            <span className="text-[11px] text-[#5f6368]">Registered at 08:02 AM</span>
            <span className="text-[11px] text-[#137333] font-medium">Verified Scan</span>
          </div>
        </div>
      </div>

      {/* Material 3 Choice Chips Navigation (Matching Academics Tab Design) */}
      <div className="flex flex-wrap items-center gap-2.5">
        {(
          [
          {
            key: 'attendance',
            label: 'Attendance',
            icon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            ),
          },
          {
            key: 'grades',
            label: 'Grades',
            icon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            ),
          },
          {
            key: 'student-details',
            label: 'Student Details',
            icon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            ),
          },
          {
            key: 'guardian-details',
            label: 'Guardian Details',
            icon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ),
          },
          ] as const
        ).map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              type="button"
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-xs sm:text-sm transition-all cursor-pointer select-none border ${isActive
                  ? 'bg-[#1a73e8] text-white border-[#1a73e8] shadow-sm'
                  : 'bg-white text-[#5f6368] border-[#dadce0] hover:bg-[#f8f9fa] hover:text-[#202124] hover:border-[#c6c8cc]'
                }`}
            >
              <span className={`transition-colors ${isActive ? 'text-white' : 'text-[#5f6368] group-hover:text-[#202124]'}`}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: ATTENDANCE (Interactive Real Calendar View with Past Months)       */}
      {/* ========================================================================= */}
      {activeTab === 'attendance' && (
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-5">
          {/* Calendar Header with Month Selector and Legend */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#dadce0]">
            <div className="flex items-center gap-3">
              {/* Month Navigation Buttons */}
              <div className="flex items-center gap-1 bg-[#f1f3f4] rounded-lg p-0.5 border border-[#dadce0]">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  title="Previous Month"
                  className="p-1.5 rounded-md hover:bg-white hover:shadow-sm text-[#5f6368] hover:text-[#202124] transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleTodayMonth}
                  className="px-2.5 py-1 text-xs font-medium rounded-md hover:bg-white hover:shadow-sm text-[#3c4043] transition-all cursor-pointer"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  title="Next Month"
                  className="p-1.5 rounded-md hover:bg-white hover:shadow-sm text-[#5f6368] hover:text-[#202124] transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#202124]">
                  {monthNames[calendarMonth]} {calendarYear}
                </h2>
              </div>
            </div>

            {/* Color Code Legend */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#137333]" />
                <span className="text-[#202124] font-medium">Present</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#b06000]" />
                <span className="text-[#202124] font-medium">Late</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c5221f]" />
                <span className="text-[#202124] font-medium">Absent</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#dadce0]" />
                <span className="text-[#5f6368]">Weekend</span>
              </span>
            </div>
          </div>

          {/* Real Calendar Grid */}
          <div className="border border-[#dadce0] rounded-xl overflow-hidden shadow-none">
            {/* Weekday Names Header */}
            <div className="grid grid-cols-7 bg-[#f8f9fa] border-b border-[#dadce0] text-center text-xs font-semibold text-[#5f6368] py-2.5">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            {/* Calendar Days Matrix (gap-px ensures 1px crisp grid borders without box gaps) */}
            <div className="grid grid-cols-7 gap-px bg-[#e8eaed]">
              {/* Previous Month Faded Trailing Days */}
              {prevMonthTrailingDays.map((d) => (
                <div
                  key={`prev-${d}`}
                  className="min-h-[58px] sm:min-h-[68px] p-2 bg-[#fafafa] flex items-center justify-center select-none cursor-default"
                >
                  <span className="text-xs font-normal text-[#bdc1c6]">{d}</span>
                </div>
              ))}

              {/* Current Month Active Days */}
              {currentMonthDays.map((d) => {
                const isToday =
                  calendarYear === 2026 && calendarMonth === 1 && d.day === 11;

                return (
                  <div
                    key={`curr-${d.day}`}
                    title={
                      d.isWeekend
                        ? `${monthNames[calendarMonth]} ${d.day}: Weekend`
                        : d.status === 'PRESENT'
                          ? `${monthNames[calendarMonth]} ${d.day}: Present (${d.time})`
                          : d.status === 'LATE'
                            ? `${monthNames[calendarMonth]} ${d.day}: Late Arrival (${d.time})`
                            : `${monthNames[calendarMonth]} ${d.day}: Absent (Unexcused)`
                    }
                    className={`min-h-[58px] sm:min-h-[68px] p-1.5 sm:p-2 flex flex-col items-center justify-center transition-colors select-none ${d.isWeekend ? 'bg-[#f8f9fa]/70' : 'bg-white hover:bg-[#f1f3f4]/60'
                      }`}
                  >
                    {d.isWeekend ? (
                      <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-[#9aa0a6]">
                        {d.day}
                      </span>
                    ) : d.status === 'PRESENT' ? (
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold bg-[#e6f4ea] text-[#137333] border border-[#ceead6] shadow-sm ${isToday ? 'ring-2 ring-[#1a73e8] ring-offset-1' : ''
                          }`}
                      >
                        {d.day}
                      </span>
                    ) : d.status === 'LATE' ? (
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold bg-[#fef7e0] text-[#b06000] border border-[#feefc3] shadow-sm ${isToday ? 'ring-2 ring-[#1a73e8] ring-offset-1' : ''
                          }`}
                      >
                        {d.day}
                      </span>
                    ) : (
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf] shadow-sm ${isToday ? 'ring-2 ring-[#1a73e8] ring-offset-1' : ''
                          }`}
                      >
                        {d.day}
                      </span>
                    )}
                  </div>
                );
              })}

              {/* Next Month Faded Leading Days */}
              {nextMonthLeadingDays.map((d) => (
                <div
                  key={`next-${d}`}
                  className="min-h-[58px] sm:min-h-[68px] p-2 bg-[#fafafa] flex items-center justify-center select-none cursor-default"
                >
                  <span className="text-xs font-normal text-[#bdc1c6]">{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Attendance Summary Bar (Computed dynamically for active month) */}
          <div className="pt-3 border-t border-[#dadce0] flex flex-wrap items-center justify-between text-xs text-[#5f6368] gap-2">
            <div className="flex items-center gap-4">
              <span>
                Total School Days: <strong className="text-[#202124]">{totalSchoolDays}</strong>
              </span>
              <span>
                Present: <strong className="text-[#137333]">{presentDaysCount}</strong>
              </span>
              <span>
                Late: <strong className="text-[#b06000]">{lateDaysCount}</strong>
              </span>
              <span>
                Absent: <strong className="text-[#c5221f]">{absentDaysCount}</strong>
              </span>
            </div>
            <div className="font-medium">
              Monthly Attendance Rate:{' '}
              <strong
                className={
                  Number(dynamicAttendanceRate) >= 90
                    ? 'text-[#137333]'
                    : Number(dynamicAttendanceRate) >= 75
                      ? 'text-[#b06000]'
                      : 'text-[#c5221f]'
                }
              >
                {dynamicAttendanceRate}%
              </strong>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: GRADES (Term by Term Official Examination Marks)                   */}
      {/* ========================================================================= */}
      {activeTab === 'grades' && (
        <div className="space-y-4">
          {/* Term Switcher */}
          <div className="bg-white p-4 rounded-2xl border border-[#dadce0] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-none">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#5f6368]">Select Academic Term:</span>
              <div className="inline-flex p-1 bg-[#f1f3f4] rounded-full border border-[#dadce0]">
                {(
                  [
                    { id: 'term1', label: 'Term 1' },
                    { id: 'term2', label: 'Term 2' },
                    { id: 'term3', label: 'Term 3' },
                  ] as const
                ).map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setSelectedTerm(t.id)}
                    className={`px-3.5 py-1 text-xs font-medium rounded-full transition-all cursor-pointer select-none ${selectedTerm === t.id
                      ? 'bg-[#1a73e8] text-white shadow-sm'
                      : 'text-[#5f6368] hover:text-[#202124]'
                      }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#5f6368]">Status:</span>
              <span
                className={`px-2.5 py-0.5 rounded-full font-medium ${termMarksData[selectedTerm].status === 'Finalized'
                  ? 'bg-[#e6f4ea] text-[#137333] border border-[#ceead6]'
                  : termMarksData[selectedTerm].status === 'In Progress'
                    ? 'bg-[#fef7e0] text-[#b06000] border border-[#feefc3]'
                    : 'bg-[#f1f3f4] text-[#5f6368] border border-[#dadce0]'
                  }`}
              >
                {termMarksData[selectedTerm].status}
              </span>
            </div>
          </div>

          {/* Selected Term Summary Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-none">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
                Term Average
              </span>
              <div className="text-2xl font-semibold text-[#1a73e8] mt-1">
                {termMarksData[selectedTerm].average !== null ? `${termMarksData[selectedTerm].average}%` : 'Pending'}
              </div>
              <span className="text-[11px] text-[#5f6368] mt-1 block">
                {termMarksData[selectedTerm].division}
              </span>
            </div>

            <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-none">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
                Class Position / Rank
              </span>
              <div className="text-2xl font-semibold text-[#202124] mt-1">
                {termMarksData[selectedTerm].rank}
              </div>
              <span className="text-[11px] text-[#5f6368] mt-1 block">
                Out of 42 students in {student.section}
              </span>
            </div>

            <div className="bg-white border border-[#dadce0] rounded-2xl p-4 shadow-none">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
                Total Evaluated Subjects
              </span>
              <div className="text-2xl font-semibold text-[#202124] mt-1">
                6 Subjects
              </div>
              <span className="text-[11px] text-[#5f6368] mt-1 block">
                Max Possible: 600 Marks
              </span>
            </div>
          </div>

          {/* Term Subjects Marks Table */}
          <div className="bg-white rounded-2xl border border-[#dadce0] overflow-hidden shadow-none">
            <div className="p-4 border-b border-[#dadce0] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#202124]">
                  {termMarksData[selectedTerm].termName} — Subject Breakdown
                </h3>
                <p className="text-xs text-[#5f6368] mt-0.5">
                  Official subject examination scores recorded under the national curriculum.
                </p>
              </div>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#f8f9fa] text-[#5f6368] font-medium border-b border-[#dadce0]">
                  <th className="p-3.5">Subject</th>
                  <th className="p-3.5 font-mono">Code</th>
                  <th className="p-3.5 text-center">Max Marks</th>
                  <th className="p-3.5 text-center">Marks Obtained</th>
                  <th className="p-3.5 text-center">Grade</th>
                  <th className="p-3.5 text-center">Class Avg</th>
                  <th className="p-3.5">Teacher Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dadce0] text-[#202124]">
                {termMarksData[selectedTerm].subjects.map((m) => (
                  <tr key={m.code} className="hover:bg-[#f8f9fa] transition-colors">
                    <td className="p-3.5 font-medium">{m.subject}</td>
                    <td className="p-3.5 font-mono text-[#5f6368]">{m.code}</td>
                    <td className="p-3.5 text-center text-[#5f6368]">{m.maxMarks}</td>
                    <td className="p-3.5 text-center font-medium font-mono text-sm">
                      {m.marks !== null ? (
                        <span className={m.marks >= 75 ? 'text-[#137333]' : m.marks >= 50 ? 'text-[#1a73e8]' : 'text-[#c5221f]'}>
                          {m.marks}
                        </span>
                      ) : (
                        <span className="text-[#9aa0a6]">--</span>
                      )}
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full font-medium ${m.grade === 'A' ? 'bg-[#e6f4ea] text-[#137333] border border-[#ceead6]' :
                        m.grade === 'B' ? 'bg-[#e8f0fe] text-[#1a73e8] border border-[#d2e3fc]' :
                          'bg-[#f1f3f4] text-[#5f6368]'
                        }`}>
                        {m.grade}
                      </span>
                    </td>
                    <td className="p-3.5 text-center font-mono text-[#5f6368]">
                      {m.classAvg !== null ? m.classAvg : '--'}
                    </td>
                    <td className="p-3.5 text-[#5f6368]">{m.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: STUDENT DETAILS (Basic Information + Health Profile)                */}
      {/* ========================================================================= */}
      {activeTab === 'student-details' && (
        <div className="space-y-6">
          {/* 1. Basic Information Section */}
          <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-6">
            <div className="pb-3 border-b border-[#dadce0] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#202124]">Basic Information</h2>
                <p className="text-xs text-[#5f6368] mt-0.5">
                  Official institutional registration and student personal demographic records.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#f1f3f4] text-[#5f6368] border border-[#dadce0]">
                {student.admissionNo}
              </span>
            </div>

            {/* Admission & Academic Identity */}
            <div>
              <h3 className="text-xs font-semibold text-[#1a73e8] uppercase tracking-wider mb-3">
                Admission & Institutional Registration
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Admission Number</span>
                  <span className="font-semibold text-sm font-mono text-[#202124] mt-0.5 block">{student.admissionNo}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Admission Date</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">{admissionDate}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Enrolled Stream / Class</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">{student.grade} ({student.section})</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Medium of Instruction</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">{medium}</span>
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <div>
              <h3 className="text-xs font-semibold text-[#1a73e8] uppercase tracking-wider mb-3">
                Student Personal Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Student Full Name</span>
                  <span className="font-semibold text-sm text-[#202124] mt-0.5 block">{student.name}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Calling Name</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">{callingName}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Date of Birth</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">
                    {new Date(student.dob).toLocaleDateString('en-GB')} <span className="text-[11px] text-[#5f6368]">(Age: 9)</span>
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Gender</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">
                    {student.gender === 'MALE' ? 'Male' : 'Female'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Birth Certificate Reg No</span>
                  <span className="font-mono font-medium text-sm text-[#202124] mt-0.5 block">{birthCertNo}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Nationality</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">{nationality}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Religion</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">{religion}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Class Roll Number</span>
                  <span className="font-medium text-sm text-[#202124] mt-0.5 block">#{student.rollNo}</span>
                </div>
              </div>
            </div>

            {/* Residential Addresses & Location */}
            <div>
              <h3 className="text-xs font-semibold text-[#1a73e8] uppercase tracking-wider mb-3">
                Residential & Geographical Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Administrative District</span>
                  <span className="font-semibold text-sm text-[#202124] mt-0.5 block">{district}</span>
                  <span className="text-[11px] text-[#5f6368] mt-1 block">Western Province • Colombo Divisional Secretariat</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Permanent Address</span>
                  <span className="font-medium text-xs text-[#202124] mt-0.5 block leading-relaxed">{permanentAddress}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                  <span className="text-[#5f6368] block">Temporary / Current Address</span>
                  <span className="font-medium text-xs text-[#202124] mt-0.5 block leading-relaxed">{temporaryAddress}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Health Profile Section */}
          <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-5">
            <div className="pb-3 border-b border-[#dadce0]">
              <h2 className="text-base font-semibold text-[#202124]">Health Profile</h2>
              <p className="text-xs text-[#5f6368] mt-0.5">
                Confidential medical record, allergies, blood group and emergency physical instructions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Blood Group */}
              <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                <span className="text-[#5f6368] text-xs block font-medium">Blood Group</span>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#fce8e6] text-[#c5221f] rounded-full border border-[#fad2cf] font-bold text-sm">
                  <span>🩸</span>
                  <span>{bloodGroup}</span>
                </div>
              </div>

              {/* Allergies */}
              <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                <span className="text-[#5f6368] text-xs block font-medium">Known Allergies</span>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#fef7e0] text-[#b06000] rounded-full border border-[#feefc3] font-medium text-xs">
                  <span>⚠️</span>
                  <span>{allergies}</span>
                </div>
              </div>

              {/* Chronic Diseases */}
              <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#dadce0]">
                <span className="text-[#5f6368] text-xs block font-medium">Chronic Diseases & Medical Conditions</span>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#e6f4ea] text-[#137333] rounded-full border border-[#ceead6] font-medium text-xs">
                  <span>✓</span>
                  <span>{diseases}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: GUARDIAN DETAILS                                                   */}
      {/* ========================================================================= */}
      {activeTab === 'guardian-details' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Primary Guardian Card */}
            <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
              <div className="pb-2 border-b border-[#dadce0] flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#202124]">Primary Guardian</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e8f0fe] text-[#1a73e8]">
                  Verified Account Linked
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#5f6368] block">Full Name</span>
                  <span className="font-semibold text-sm text-[#202124]">{student.guardianName}</span>
                </div>
                <div>
                  <span className="text-[#5f6368] block">Relationship</span>
                  <span className="font-medium text-sm text-[#202124]">{student.guardianRelation || 'Father'}</span>
                </div>
                <div>
                  <span className="text-[#5f6368] block">National Identity Card (NIC)</span>
                  <span className="font-medium text-sm font-mono text-[#202124]">198214502390</span>
                </div>
                <div>
                  <span className="text-[#5f6368] block">Primary Mobile Phone</span>
                  <span className="font-medium text-sm text-[#1a73e8] font-mono">{student.guardianPhone}</span>
                </div>
                <div>
                  <span className="text-[#5f6368] block">Email Address</span>
                  <span className="font-medium text-sm text-[#202124]">sunil.silva@telecom.lk</span>
                </div>
                <div>
                  <span className="text-[#5f6368] block">Occupation & Employer</span>
                  <span className="font-medium text-sm text-[#202124]">Senior Telecom Engineer • Sri Lanka Telecom PLC</span>
                </div>
              </div>
            </div>

            {/* Secondary Guardian & Transport Details */}
            <div className="space-y-6">
              {/* Secondary Guardian */}
              <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
                <div className="pb-2 border-b border-[#dadce0]">
                  <h2 className="text-base font-semibold text-[#202124]">Secondary / Alternate Guardian</h2>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[#5f6368] block">Full Name</span>
                    <span className="font-semibold text-sm text-[#202124]">Chithra Menike Silva</span>
                  </div>
                  <div>
                    <span className="text-[#5f6368] block">Relationship</span>
                    <span className="font-medium text-sm text-[#202124]">Mother</span>
                  </div>
                  <div>
                    <span className="text-[#5f6368] block">Contact Phone</span>
                    <span className="font-medium text-sm text-[#202124] font-mono">+94 71 888 4321</span>
                  </div>
                  <div>
                    <span className="text-[#5f6368] block">Occupation</span>
                    <span className="font-medium text-sm text-[#202124]">Bank Executive, Commercial Bank PLC</span>
                  </div>
                </div>
              </div>

              {/* School Van / Transport */}
              <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
                <div className="pb-2 border-b border-[#dadce0] flex items-center justify-between">
                  <h2 className="text-base font-semibold text-[#202124]">Emergency Van / Transport Driver</h2>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#f1f3f4] text-[#5f6368]">
                    School Route 4
                  </span>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[#5f6368] block">Driver Full Name</span>
                    <span className="font-semibold text-sm text-[#202124]">Mr. W. Somapala</span>
                  </div>
                  <div>
                    <span className="text-[#5f6368] block">Driver Contact Number</span>
                    <span className="font-medium text-sm text-[#202124] font-mono">+94 77 444 8899</span>
                  </div>
                  <div>
                    <span className="text-[#5f6368] block">Vehicle Registration Number</span>
                    <span className="font-medium text-sm font-mono text-[#202124]">WP NA-4521 (Toyota HiAce White)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

