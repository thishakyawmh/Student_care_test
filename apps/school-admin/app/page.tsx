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
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const absentStudents = mockStudents.filter((s) => s.todayStatus === 'ABSENT');

  const handleSendGuardianAlert = (studentId: string, guardianName: string) => {
    setSentAlerts((prev) => ({ ...prev, [studentId]: true }));
    setToastMessage(
      `Push notification sent to connected parent account (${guardianName}).`
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="pb-3 border-b border-[#dadce0]">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-[#202124] tracking-tight">Dashboard</h1>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
            COL-ANANDA-01
          </span>
        </div>
        <p className="text-sm text-[#5f6368]">
          Ananda College, Colombo 10 • Today: {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss alert"
            onClick={() => setToastMessage(null)}
            className="text-[#1a73e8] hover:opacity-75"
          >
            ✕
          </button>
        </div>
      )}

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
          subtitle="Grades 01-13 across 4 mediums"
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
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-medium text-[#202124]">Classroom Stream Attendance</h2>
                <p className="text-xs text-[#5f6368]">
                  Real-time morning roll call completion by class teachers.
                </p>
              </div>
              <Link href="/attendance" className="text-xs font-medium text-[#1a73e8] hover:underline">
                View all 78 classes →
              </Link>
            </div>

            <div className="space-y-3.5">
              {mockClassStreams.map((cls) => (
                <div key={cls.id} className="p-3.5 bg-[#f8f9fa] rounded-xl border border-[#dadce0] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-[#202124] text-sm">{cls.section}</span>
                      <span className="text-[#5f6368] ml-2 font-normal">Teacher: {cls.classTeacher}</span>
                    </div>
                    <span className="font-medium text-[#1a73e8] bg-[#e8f0fe] px-2.5 py-0.5 rounded-full text-[11px]">
                      {cls.presentToday} / {cls.totalStudents} Present ({cls.attendanceRate}%)
                    </span>
                  </div>
                  <div className="w-full bg-[#f1f3f4] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1a73e8] h-full rounded-full transition-all"
                      style={{ width: `${cls.attendanceRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#dadce0] flex items-center justify-between text-xs text-[#5f6368]">
            <span>Morning Roll Call Window closes at 08:45 AM daily.</span>
            <Link href="/attendance/teacher" className="text-[#1a73e8] font-medium hover:underline">
              Teacher Roll Call Mode →
            </Link>
          </div>
        </div>

        {/* Right Column: Absences & Follow-up Action */}
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-[#202124]">Absence Action List</h2>
              <span className="text-xs font-medium text-[#c5221f] bg-[#fce8e6] px-2.5 py-0.5 rounded-full">
                Requires Notification
              </span>
            </div>

            <div className="divide-y divide-[#f1f3f4]">
              {absentStudents.map((stu) => {
                const isSent = sentAlerts[stu.id];
                return (
                  <div key={stu.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between text-xs">
                      <div>
                        <span className="font-medium text-[#202124]">{stu.name}</span>
                        <p className="text-[11px] text-[#5f6368]">
                          {stu.section} • Roll #{stu.rollNo}
                        </p>
                      </div>
                      <StatusChip status="Absent" />
                    </div>

                    <div className="flex items-center justify-between text-[11px] bg-[#f8f9fa] p-2.5 rounded-xl border border-[#dadce0]">
                      <div className="truncate">
                        <span className="text-[#202124] font-medium">{stu.guardianName}</span>
                        <span className="text-[#137333] ml-1.5 text-[10px] font-medium bg-[#e6f4ea] px-2 py-0.5 rounded-full">App Connected</span>
                      </div>
                      <button
                        onClick={() => handleSendGuardianAlert(stu.id, stu.guardianName)}
                        disabled={isSent}
                        className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          isSent
                            ? 'bg-[#137333] text-white cursor-default'
                            : 'bg-[#1a73e8] text-white hover:bg-[#1557b0]'
                        }`}
                      >
                        {isSent ? 'Push Sent ✓' : 'Send Push Alert'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#dadce0]">
            <Link
              href="/students"
              className="w-full py-2.5 bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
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

