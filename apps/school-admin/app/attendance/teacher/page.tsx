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
      <div className="bg-[#0b57d0] text-white p-6 rounded-2xl shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
              Class Teacher Desk
            </span>
            <span className="text-xs text-white/90">Room 204</span>
          </div>
          <h1 className="text-2xl font-normal">Grade 4B Daily Attendance</h1>
          <p className="text-xs text-white/90">
            Teacher: Mrs. Sujatha Perera • Ananda College Colombo
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/attendance"
            className="px-4 py-2 text-xs font-medium rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            ← Admin View
          </Link>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-5 py-2 text-xs font-medium rounded-full bg-white text-[#0b57d0] hover:bg-[#d3e3fd] transition-colors shadow-none"
          >
            Submit Roll Call
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl border border-[#c2d7fa] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#0b57d0]">✕</button>
        </div>
      )}

      {/* Quick Summary Pill Bar */}
      <div className="grid grid-cols-4 gap-3 text-center text-xs">
        <div className="p-3.5 bg-white rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)]">
          <span className="text-[#137333] font-normal block text-xl">{presentCount}</span>
          <span className="text-[#444746]">Present</span>
        </div>
        <div className="p-3.5 bg-white rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)]">
          <span className="text-[#c5221f] font-normal block text-xl">{absentCount}</span>
          <span className="text-[#444746]">Absent</span>
        </div>
        <div className="p-3.5 bg-white rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)]">
          <span className="text-[#b06000] font-normal block text-xl">{lateCount}</span>
          <span className="text-[#444746]">Late</span>
        </div>
        <div className="p-3.5 bg-white rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)]">
          <span className="text-[#0b57d0] font-normal block text-xl">{excusedCount}</span>
          <span className="text-[#444746]">Excused</span>
        </div>
      </div>

      {/* Student Tap Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {students.map((stu) => (
          <div
            key={stu.id}
            className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 truncate">
              <span className="w-9 h-9 rounded-full bg-[#d3e3fd] text-[#041e49] font-medium text-xs flex items-center justify-center flex-shrink-0">
                {stu.rollNo}
              </span>
              <div className="truncate">
                <span className="font-medium text-sm text-[#1f1f1f] block truncate">
                  {stu.name}
                </span>
                <span className="text-[11px] text-[#444746] font-mono">
                  {stu.admissionNo}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              {(
                [
                  { k: 'PRESENT', label: 'P', active: 'bg-[#137333] text-white', idle: 'bg-[#e6f4ea] text-[#137333]' },
                  { k: 'ABSENT', label: 'A', active: 'bg-[#c5221f] text-white', idle: 'bg-[#fce8e6] text-[#c5221f]' },
                  { k: 'LATE', label: 'L', active: 'bg-[#b06000] text-white', idle: 'bg-[#fef7e0] text-[#b06000]' },
                  { k: 'EXCUSED', label: 'E', active: 'bg-[#0b57d0] text-white', idle: 'bg-[#d3e3fd] text-[#041e49]' },
                ] as const
              ).map((btn) => {
                const isSelected = stu.todayStatus === btn.k;
                return (
                  <button
                    type="button"
                    key={btn.k}
                    onClick={() => updateStatus(stu.id, btn.k)}
                    className={`w-8 h-8 rounded-full font-medium text-xs transition-all ${
                      isSelected
                        ? btn.active + ' ring-2 ring-offset-1 ring-[#e2e7ee] shadow-sm'
                        : btn.idle + ' opacity-70 hover:opacity-100'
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

