'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { StatCard, StatusChip, AlertBanner } from '@student-care/shared-ui';
import {
  mockStudents,
  mockClassStreams,
  mockSchoolNotices,
} from '@/lib/mock-data/school-data';

export default function SchoolDashboardPage() {
  const [sentAlerts, setSentAlerts] = useState<Record<string, boolean>>({});
  const absentStudents = mockStudents.filter((s) => s.todayStatus === 'ABSENT');

  const handleSendGuardianAlert = (studentId: string, guardianPhone: string) => {
    setSentAlerts((prev) => ({ ...prev, [studentId]: true }));
    alert(`SMS Alert dispatched to ${guardianPhone}: "Student Care Alert: Your child was marked absent today without leave."`);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-[#1d1b20]">Daily School Overview</h1>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#eaddff] text-[#21005d]">
              COL-ANANDA-01
            </span>
          </div>
          <p className="text-sm text-[#49454f]">
            Ananda College, Colombo 10 • Today: {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/attendance"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <span>Class Roll Call</span>
          </Link>
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#cac4d0] text-[#1d1b20] text-sm font-semibold rounded-lg hover:bg-[#f3edf7] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
            <span>Broadcast Circular</span>
          </Link>
        </div>
      </div>

      {/* Emergency Alert Banner */}
      <AlertBanner
        severity="warning"
        title="Adverse Weather Advisory — Early Dismissal Protocol Active"
        description="Western Province education directorate advisory: Primary classes (Grades 1-5) close at 12:30 PM today. Guardian transport circular dispatched."
        actionLabel="View Circular"
        actionHref="/notices"
      />

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Attendance Today"
          value="95.1%"
          subtitle="3,280 of 3,450 students present"
          trend={{ value: '+0.5% vs yesterday', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Roll Call Progress"
          value="74 / 78"
          subtitle="4 classrooms pending submission"
          trend={{ value: '94.8% completed', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
        />
        <StatCard
          title="Unexcused Absences"
          value="18"
          subtitle="14 guardian SMS sent"
          trend={{ value: '4 pending alert', isPositive: false }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />
        <StatCard
          title="Term 1 Exams Published"
          value="2 / 4"
          subtitle="Science & Math ready"
          trend={{ value: 'English pending', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
        />
      </div>

      {/* Main Grid: Class Streams Status & Absence Follow-up */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Grade Streams Attendance */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-[#1d1b20]">Classroom Stream Attendance</h2>
                <p className="text-xs text-[#49454f]">
                  Real-time morning roll call completion by class teachers.
                </p>
              </div>
              <Link href="/attendance" className="text-xs font-semibold text-[#6750a4] hover:underline">
                View all 78 classes →
              </Link>
            </div>

            <div className="space-y-4">
              {mockClassStreams.map((cls) => (
                <div key={cls.id} className="p-3.5 bg-[#f7f2fa]/60 rounded-xl border border-[#cac4d0]/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#1d1b20] text-sm">{cls.section}</span>
                      <span className="text-[#79747e] ml-2 font-medium">Teacher: {cls.classTeacher}</span>
                    </div>
                    <span className="font-semibold text-[#21005d] bg-[#eaddff] px-2 py-0.5 rounded text-[11px]">
                      {cls.presentToday} / {cls.totalStudents} Present ({cls.attendanceRate}%)
                    </span>
                  </div>
                  <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#cac4d0]/40">
                    <div
                      className="bg-[#6750a4] h-full rounded-full transition-all"
                      style={{ width: `${cls.attendanceRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#cac4d0]/50 flex items-center justify-between text-xs text-[#49454f]">
            <span>Morning Roll Call Window closes at 08:45 AM daily.</span>
            <Link href="/attendance/teacher" className="text-[#6750a4] font-semibold hover:underline">
              Teacher Roll Call Mode →
            </Link>
          </div>
        </div>

        {/* Right Column: Absences & Follow-up Action */}
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1d1b20]">Absence Action List</h2>
              <span className="text-xs font-bold text-[#b3261e] bg-[#f9dedc] px-2 py-0.5 rounded">
                Requires Notification
              </span>
            </div>

            <div className="divide-y divide-[#cac4d0]/40">
              {absentStudents.map((stu) => {
                const isSent = sentAlerts[stu.id];
                return (
                  <div key={stu.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between text-xs">
                      <div>
                        <span className="font-semibold text-[#1d1b20]">{stu.name}</span>
                        <p className="text-[11px] text-[#79747e]">
                          {stu.section} • Roll #{stu.rollNo}
                        </p>
                      </div>
                      <StatusChip status="Absent" />
                    </div>

                    <div className="flex items-center justify-between text-[11px] bg-[#f7f2fa] p-2 rounded-lg">
                      <div className="truncate">
                        <span className="text-[#49454f]">{stu.guardianName}</span>
                        <span className="text-[#79747e] ml-1 font-mono">({stu.guardianPhone})</span>
                      </div>
                      <button
                        onClick={() => handleSendGuardianAlert(stu.id, stu.guardianPhone)}
                        disabled={isSent}
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                          isSent
                            ? 'bg-[#146c43] text-white cursor-default'
                            : 'bg-[#6750a4] text-white hover:bg-[#533f85]'
                        }`}
                      >
                        {isSent ? 'SMS Sent ✓' : 'Send SMS'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#cac4d0]/50">
            <Link
              href="/students"
              className="w-full py-2 bg-[#f3edf7] text-[#6750a4] hover:bg-[#eaddff] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>View Full Student Directory</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

