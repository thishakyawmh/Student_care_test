'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { StatCard, StatusChip } from '@student-care/shared-ui';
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
      <div className="pb-2 border-b border-[#cac4d0]/60">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-[#1d1b20]">Dashboard</h1>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#eaddff] text-[#21005d]">
            COL-ANANDA-01
          </span>
        </div>
        <p className="text-sm text-[#49454f]">
          Ananda College, Colombo 10 • Today: {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value="3,450"
          subtitle="3,280 present today (95.1%)"
          trend={{ value: '+42 this academic year', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          }
        />
        <StatCard
          title="Total Staff"
          value="142"
          subtitle="128 academic, 14 administrative"
          trend={{ value: '100% on active duty', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
        <StatCard
          title="Total Classes"
          value="78"
          subtitle="Grades 1-13 across 4 mediums"
          trend={{ value: '74 roll calls submitted', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
        <StatCard
          title="Parental Accounts Linked"
          value="3,180"
          subtitle="92.2% guardian coverage"
          trend={{ value: '+14 linked this week', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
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

