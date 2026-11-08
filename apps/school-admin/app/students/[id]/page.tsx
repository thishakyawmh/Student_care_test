'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { StatCard, StatusChip } from '@student-care/shared-ui';
import { mockStudents, mockStudentMarks } from '@/lib/mock-data/school-data';

export default function StudentProfilePage() {
  const params = useParams();
  const studentId = params?.id as string;
  const student = mockStudents.find((s) => s.id === studentId) || mockStudents[0];

  const [activeTab, setActiveTab] = useState<'attendance' | 'marks' | 'guardian'>('attendance');

  // Academic marks for Liam Chen Silva or default student
  const sampleMarks = [
    { subject: 'Mathematics', marks: 92, grade: 'A', remarks: 'Exceptional problem-solving.' },
    { subject: 'Science & Health', marks: 88, grade: 'A', remarks: 'Thorough understanding of biological concepts.' },
    { subject: 'English Language', marks: 95, grade: 'A', remarks: 'Exemplary reading comprehension & vocabulary.' },
    { subject: 'Sinhala Language', marks: 84, grade: 'A', remarks: 'Strong written and oral composition.' },
    { subject: 'Buddhism & Ethics', marks: 90, grade: 'A', remarks: 'Consistent excellence in moral studies.' },
  ];

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link
          href="/students"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6750a4] hover:underline mb-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Students Roster</span>
        </Link>
      </div>

      {/* Student Banner */}
      <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#6750a4]/10 text-[#6750a4] flex items-center justify-center font-bold text-2xl border border-[#6750a4]/20 flex-shrink-0">
            {student.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-[#1d1b20]">{student.name}</h1>
              <StatusChip status={student.status === 'ACTIVE' ? 'Active' : 'Suspended'} />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#49454f]">
              <span className="font-mono bg-[#f7f2fa] px-2 py-0.5 rounded border border-[#cac4d0]/50">
                {student.admissionNo}
              </span>
              <span>•</span>
              <span className="font-semibold text-[#6750a4]">{student.section}</span>
              <span>•</span>
              <span>Roll #{student.rollNo}</span>
              <span>•</span>
              <span>DOB: {new Date(student.dob).toLocaleDateString('en-GB')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => alert(`Official Report Card for ${student.name} downloaded as PDF.`)}
            className="px-4 py-2 bg-[#6750a4] text-white text-xs font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
          >
            Download Report Card
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Overall Attendance"
          value={`${student.attendanceRate}%`}
          subtitle="96 days present of 100 school days"
          trend={{ value: 'Above class avg (92.8%)', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Term 1 Overall Average"
          value="89.8%"
          subtitle="Grade A Distinction"
          trend={{ value: 'Rank: 3 of 42', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          }
        />
        <StatCard
          title="Today's Roll Call"
          value={student.todayStatus}
          subtitle="Registered at 08:02 AM"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#cac4d0] gap-4">
        {[
          { key: 'attendance', label: 'Attendance History' },
          { key: 'marks', label: 'Academic Term Marks' },
          { key: 'guardian', label: 'Guardian & Health Profile' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`pb-3 text-sm font-semibold transition-colors border-b-2 -mb-[2px] ${
              activeTab === tab.key
                ? 'border-[#6750a4] text-[#6750a4]'
                : 'border-transparent text-[#49454f] hover:text-[#1d1b20]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Attendance */}
      {activeTab === 'attendance' && (
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#cac4d0]/50">
            <h2 className="text-base font-bold text-[#1d1b20]">February 2026 Daily Roll Call</h2>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#146c43]" /> Present</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#b3261e]" /> Absent</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#8a5300]" /> Late</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 text-xs">
            {Array.from({ length: 18 }, (_, i) => {
              const day = i + 1;
              const status = day === 6 ? 'LATE' : day === 14 ? 'ABSENT' : 'PRESENT';
              return (
                <div
                  key={day}
                  className={`p-2.5 rounded-lg border text-center ${
                    status === 'PRESENT'
                      ? 'bg-[#e7f5ea] border-[#146c43]/30 text-[#146c43]'
                      : status === 'LATE'
                      ? 'bg-[#fff4d6] border-[#8a5300]/30 text-[#8a5300]'
                      : 'bg-[#f9dedc] border-[#b3261e]/30 text-[#b3261e]'
                  }`}
                >
                  <span className="font-bold block text-sm">Feb {day}</span>
                  <span className="text-[10px] font-semibold">{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab: Marks */}
      {activeTab === 'marks' && (
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#cac4d0]/50">
            <div>
              <h2 className="text-base font-bold text-[#1d1b20]">Term 1 Examination Official Marks</h2>
              <p className="text-xs text-[#49454f]">Academic Year 2026 • Published by Examination Board</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#e7f5ea] text-[#146c43] border border-[#146c43]/20">
              Verified & Published
            </span>
          </div>

          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#f7f2fa] text-[#49454f] font-semibold uppercase border-b border-[#cac4d0]">
                <th className="p-3">Subject</th>
                <th className="p-3 text-right">Score (/100)</th>
                <th className="p-3 text-center">Grade</th>
                <th className="p-3">Teacher Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#cac4d0]/40 text-[#1d1b20]">
              {sampleMarks.map((m) => (
                <tr key={m.subject} className="hover:bg-[#f7f2fa]/40">
                  <td className="p-3 font-semibold">{m.subject}</td>
                  <td className="p-3 text-right font-bold text-sm">{m.marks}</td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 rounded font-bold bg-[#eaddff] text-[#21005d]">
                      {m.grade}
                    </span>
                  </td>
                  <td className="p-3 text-[#49454f]">{m.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab: Guardian & Health */}
      {activeTab === 'guardian' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
              Primary Guardian
            </h2>
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[#79747e] block">Full Name</span>
                <span className="font-semibold text-sm text-[#1d1b20]">{student.guardianName}</span>
              </div>
              <div>
                <span className="text-[#79747e] block">Relationship</span>
                <span className="font-semibold text-[#1d1b20]">{student.guardianRelation}</span>
              </div>
              <div>
                <span className="text-[#79747e] block">Primary Contact Phone</span>
                <span className="font-semibold text-[#1d1b20] font-mono">{student.guardianPhone}</span>
              </div>
              <div>
                <span className="text-[#79747e] block">Home Residential Address</span>
                <span className="font-semibold text-[#1d1b20]">{student.address}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
              Health, Allergy & Emergency
            </h2>
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[#79747e] block">Blood Group</span>
                <span className="font-semibold text-[#1d1b20]">O+ Positive</span>
              </div>
              <div>
                <span className="text-[#79747e] block">Known Allergies</span>
                <span className="font-semibold text-[#1d1b20]">None recorded</span>
              </div>
              <div>
                <span className="text-[#79747e] block">Emergency Van / Transport Driver</span>
                <span className="font-semibold text-[#1d1b20]">Mr. W. Somapala (+94 77 444 8899)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

