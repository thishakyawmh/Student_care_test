'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { StatusChip, StatCard, ConfirmationModal } from '@student-care/shared-ui';
import { mockStudents, StudentRecord } from '@/lib/mock-data/school-data';

export default function DailyAttendancePage() {
  const [selectedClass, setSelectedClass] = useState('4B');
  const [attendanceDate, setAttendanceDate] = useState('2026-02-11');
  const [roster, setRoster] = useState<StudentRecord[]>(
    mockStudents.filter((s) => s.section === '4B')
  );
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const setStudentStatus = (studentId: string, status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED') => {
    setRoster((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, todayStatus: status } : s))
    );
  };

  const handleMarkAllPresent = () => {
    setRoster((prev) => prev.map((s) => ({ ...s, todayStatus: 'PRESENT' })));
    setToastMessage('All students marked as Present.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const presentCount = roster.filter((s) => s.todayStatus === 'PRESENT').length;
  const absentCount = roster.filter((s) => s.todayStatus === 'ABSENT').length;
  const lateCount = roster.filter((s) => s.todayStatus === 'LATE').length;
  const excusedCount = roster.filter((s) => s.todayStatus === 'EXCUSED').length;

  const handleConfirmSubmission = () => {
    setShowSubmitModal(false);
    setToastMessage(`Roll call for ${selectedClass} submitted. ${absentCount} SMS alert(s) queued for dispatch.`);
    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Daily Attendance Register</h1>
          <p className="text-sm text-[#49454f]">
            Record morning roll call, track unexcused absences, and trigger instant caregiver SMS alerts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/attendance/teacher"
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-[#cac4d0] text-[#1d1b20] hover:bg-[#f3edf7] transition-colors"
          >
            Tablet / Teacher Mode
          </Link>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#6750a4] text-white hover:bg-[#533f85] transition-colors shadow-xs"
          >
            Submit & Dispatch SMS
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Class and Date Controls */}
      <div className="bg-white p-4 rounded-xl border border-[#cac4d0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#49454f]">Class:</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-3 py-1.5 text-xs bg-[#f7f2fa] border border-[#cac4d0] rounded-lg font-semibold text-[#1d1b20] focus:ring-2 focus:ring-[#6750a4]"
            >
              <option value="4B">Grade 4B (Mrs. Sujatha Perera)</option>
              <option value="7A">Grade 7A (Mr. Bandara Dissanayake)</option>
              <option value="10C">Grade 10C (Mrs. Kanthi Wickrama)</option>
              <option value="12 Science A">Grade 12 Science A (Dr. Athula Senaratne)</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#49454f]">Date:</label>
            <input
              type="date"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
              className="px-3 py-1.5 text-xs bg-[#f7f2fa] border border-[#cac4d0] rounded-lg font-semibold text-[#1d1b20]"
            />
          </div>
        </div>

        <button
          onClick={handleMarkAllPresent}
          className="text-xs font-semibold text-[#6750a4] hover:bg-[#eaddff] px-3 py-1.5 rounded-lg border border-[#6750a4]/30 transition-colors"
        >
          Mark All Present (✓)
        </button>
      </div>

      {/* Summary Status Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-[#e7f5ea] border border-[#146c43]/30 rounded-xl text-center">
          <span className="text-xs font-semibold text-[#146c43] block">Present</span>
          <span className="text-xl font-bold text-[#146c43]">{presentCount}</span>
        </div>
        <div className="p-3 bg-[#f9dedc] border border-[#b3261e]/30 rounded-xl text-center">
          <span className="text-xs font-semibold text-[#b3261e] block">Absent</span>
          <span className="text-xl font-bold text-[#b3261e]">{absentCount}</span>
        </div>
        <div className="p-3 bg-[#fff4d6] border border-[#8a5300]/30 rounded-xl text-center">
          <span className="text-xs font-semibold text-[#8a5300] block">Late</span>
          <span className="text-xl font-bold text-[#8a5300]">{lateCount}</span>
        </div>
        <div className="p-3 bg-[#f3edf7] border border-[#cac4d0] rounded-xl text-center">
          <span className="text-xs font-semibold text-[#49454f] block">Excused</span>
          <span className="text-xl font-bold text-[#1d1b20]">{excusedCount}</span>
        </div>
      </div>

      {/* Roll Call Interactive Roster Table */}
      <div className="bg-white rounded-xl border border-[#cac4d0] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f7f2fa] text-[#49454f] font-semibold uppercase border-b border-[#cac4d0]">
                <th className="p-3.5">Roll #</th>
                <th className="p-3.5">Student Name</th>
                <th className="p-3.5">Admission No</th>
                <th className="p-3.5 text-center">Attendance Status</th>
                <th className="p-3.5">Guardian Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#cac4d0]/50 text-[#1d1b20]">
              {roster.map((stu) => (
                <tr key={stu.id} className="hover:bg-[#f7f2fa]/40 transition-colors">
                  <td className="p-3.5 font-bold font-mono text-[#49454f]">{stu.rollNo}</td>
                  <td className="p-3.5 font-semibold text-sm">
                    <Link href={`/students/${stu.id}`} className="hover:text-[#6750a4]">
                      {stu.name}
                    </Link>
                  </td>
                  <td className="p-3.5 font-mono text-[#79747e]">{stu.admissionNo}</td>
                  <td className="p-3.5">
                    <div className="flex items-center justify-center gap-1.5">
                      {[
                        { key: 'PRESENT', label: 'P', color: 'bg-[#146c43] text-white', inactive: 'bg-[#e7f5ea] text-[#146c43]' },
                        { key: 'ABSENT', label: 'A', color: 'bg-[#b3261e] text-white', inactive: 'bg-[#f9dedc] text-[#b3261e]' },
                        { key: 'LATE', label: 'L', color: 'bg-[#8a5300] text-white', inactive: 'bg-[#fff4d6] text-[#8a5300]' },
                        { key: 'EXCUSED', label: 'E', color: 'bg-[#6750a4] text-white', inactive: 'bg-[#f3edf7] text-[#6750a4]' },
                      ].map((btn) => {
                        const isCurrent = stu.todayStatus === btn.key;
                        return (
                          <button
                            key={btn.key}
                            onClick={() => setStudentStatus(stu.id, btn.key as any)}
                            className={`w-7 h-7 rounded-lg font-bold text-xs transition-all ${
                              isCurrent ? btn.color + ' ring-2 ring-offset-1 ring-black/20 shadow-xs' : btn.inactive + ' opacity-70 hover:opacity-100'
                            }`}
                          >
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                  <td className="p-3.5 text-[#79747e] font-mono">
                    {stu.guardianPhone} ({stu.guardianRelation})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showSubmitModal}
        title="Submit Roll Call & Broadcast SMS"
        description={`Confirm submission of daily attendance for ${selectedClass} (${roster.length} students). ${absentCount} absence SMS alerts will be transmitted to parents.`}
        confirmLabel="Submit & Send Alerts"
        cancelLabel="Review"
        onConfirm={handleConfirmSubmission}
        onClose={() => setShowSubmitModal(false)}
      />
    </div>
  );
}

