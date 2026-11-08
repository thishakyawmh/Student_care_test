'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { StatusChip, ConfirmationModal } from '@student-care/shared-ui';
import { mockStudents, StudentRecord } from '@/lib/mock-data/school-data';

export default function TeacherRollCallPage() {
  const [students, setStudents] = useState<StudentRecord[]>(
    mockStudents.filter((s) => s.section === '4B')
  );
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const updateStatus = (id: string, status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED') => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, todayStatus: status } : s))
    );
  };

  const presentCount = students.filter((s) => s.todayStatus === 'PRESENT').length;
  const absentCount = students.filter((s) => s.todayStatus === 'ABSENT').length;
  const lateCount = students.filter((s) => s.todayStatus === 'LATE').length;
  const excusedCount = students.filter((s) => s.todayStatus === 'EXCUSED').length;

  const handleConfirm = () => {
    setShowSubmitModal(false);
    setToastMessage('Grade 4B Morning Roll Call recorded. Office records updated.');
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Teacher Header Card */}
      <div className="bg-[#6750a4] text-white p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
              Class Teacher Desk
            </span>
            <span className="text-xs text-white/80">Room 204</span>
          </div>
          <h1 className="text-2xl font-bold">Grade 4B Daily Attendance</h1>
          <p className="text-xs text-white/80">
            Teacher: Mrs. Sujatha Perera • Ananda College Colombo
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/attendance"
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            ← Admin View
          </Link>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-white text-[#6750a4] hover:bg-[#f3edf7] transition-colors shadow-sm"
          >
            Submit Roll Call
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Quick Summary Pill Bar */}
      <div className="grid grid-cols-4 gap-3 text-center text-xs">
        <div className="p-3 bg-white rounded-xl border border-[#cac4d0]">
          <span className="text-[#146c43] font-bold block text-lg">{presentCount}</span>
          <span className="text-[#79747e]">Present</span>
        </div>
        <div className="p-3 bg-white rounded-xl border border-[#cac4d0]">
          <span className="text-[#b3261e] font-bold block text-lg">{absentCount}</span>
          <span className="text-[#79747e]">Absent</span>
        </div>
        <div className="p-3 bg-white rounded-xl border border-[#cac4d0]">
          <span className="text-[#8a5300] font-bold block text-lg">{lateCount}</span>
          <span className="text-[#79747e]">Late</span>
        </div>
        <div className="p-3 bg-white rounded-xl border border-[#cac4d0]">
          <span className="text-[#6750a4] font-bold block text-lg">{excusedCount}</span>
          <span className="text-[#79747e]">Excused</span>
        </div>
      </div>

      {/* Student Tap Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {students.map((stu) => (
          <div
            key={stu.id}
            className="bg-white p-4 rounded-xl border border-[#cac4d0] shadow-xs flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 truncate">
              <span className="w-8 h-8 rounded-full bg-[#f3edf7] text-[#6750a4] font-bold text-xs flex items-center justify-center flex-shrink-0">
                {stu.rollNo}
              </span>
              <div className="truncate">
                <span className="font-bold text-sm text-[#1d1b20] block truncate">
                  {stu.name}
                </span>
                <span className="text-[11px] text-[#79747e] font-mono">
                  {stu.admissionNo}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              {[
                { k: 'PRESENT', label: 'P', active: 'bg-[#146c43] text-white', idle: 'bg-[#e7f5ea] text-[#146c43]' },
                { k: 'ABSENT', label: 'A', active: 'bg-[#b3261e] text-white', idle: 'bg-[#f9dedc] text-[#b3261e]' },
                { k: 'LATE', label: 'L', active: 'bg-[#8a5300] text-white', idle: 'bg-[#fff4d6] text-[#8a5300]' },
                { k: 'EXCUSED', label: 'E', active: 'bg-[#6750a4] text-white', idle: 'bg-[#f3edf7] text-[#6750a4]' },
              ].map((btn) => {
                const isSelected = stu.todayStatus === btn.k;
                return (
                  <button
                    key={btn.k}
                    onClick={() => updateStatus(stu.id, btn.k as any)}
                    className={`w-8 h-8 rounded-lg font-bold text-xs transition-all ${
                      isSelected
                        ? btn.active + ' ring-2 ring-offset-1 ring-black/20 shadow-xs'
                        : btn.idle + ' opacity-60 hover:opacity-100'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <ConfirmationModal
        isOpen={showSubmitModal}
        title="Confirm Grade 4B Roll Call"
        description={`Submit attendance for Grade 4B? ${presentCount} present, ${absentCount} absent.`}
        confirmLabel="Confirm Roll Call"
        cancelLabel="Keep Editing"
        onConfirm={handleConfirm}
        onClose={() => setShowSubmitModal(false)}
      />
    </div>
  );
}

