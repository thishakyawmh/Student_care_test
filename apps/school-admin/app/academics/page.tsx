'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DataTable, Column, InputField } from '@student-care/shared-ui';
import { mockClassStreams, ClassStream } from '@/lib/mock-data/school-data';

export default function AcademicsClassesPage() {
  const [classes, setClasses] = useState<ClassStream[]>(mockClassStreams);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newGrade, setNewGrade] = useState('Grade 5');
  const [newSection, setNewSection] = useState('5A');
  const [newRoom, setNewRoom] = useState('Room 212');
  const [newTeacher, setNewTeacher] = useState('');
  const [newCapacity, setNewCapacity] = useState(40);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacher.trim()) return;

    const newCls: ClassStream = {
      id: `cls-${Date.now()}`,
      grade: newGrade,
      section: newSection,
      room: newRoom,
      classTeacher: newTeacher.trim(),
      totalStudents: newCapacity,
      presentToday: newCapacity,
      attendanceRate: 100,
    };

    setClasses([...classes, newCls]);
    setShowAddModal(false);
    setNewTeacher('');
    setToastMessage(`Classroom ${newSection} created successfully.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const columns: Column<ClassStream>[] = [
    {
      key: 'section',
      header: 'Stream & Grade',
      render: (c) => (
        <div className="flex flex-col">
          <span className="font-bold text-sm text-[#1d1b20]">{c.section}</span>
          <span className="text-xs text-[#6750a4] font-medium">{c.grade}</span>
        </div>
      ),
    },
    {
      key: 'classTeacher',
      header: 'Assigned Class Teacher',
      render: (c) => <span className="font-medium text-xs text-[#1d1b20]">{c.classTeacher}</span>,
    },
    {
      key: 'room',
      header: 'Assigned Room',
      render: (c) => <span className="text-xs text-[#79747e] font-mono">{c.room}</span>,
    },
    {
      key: 'totalStudents',
      header: 'Enrolled Capacity',
      align: 'right',
      render: (c) => <span className="text-xs font-semibold text-[#1d1b20]">{c.totalStudents} Students</span>,
    },
    {
      key: 'attendanceRate',
      header: 'Today’s Attendance',
      align: 'right',
      render: (c) => (
        <span className="text-xs font-bold text-[#146c43]">
          {c.presentToday} / {c.totalStudents} ({c.attendanceRate}%)
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (c) => (
        <Link
          href={`/attendance?class=${c.section}`}
          className="px-2.5 py-1 text-xs font-semibold text-[#6750a4] bg-[#f3edf7] hover:bg-[#eaddff] rounded-lg transition-colors"
        >
          Roll Call →
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Classes & Academic Streams</h1>
          <p className="text-sm text-[#49454f]">
            Grade structure, room assignments, and allocated class master teachers.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Classroom Stream</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Classes Table */}
      <DataTable
        columns={columns}
        data={classes}
        keyExtractor={(item) => item.id}
        emptyMessage="No classes configured yet."
      />

      {/* Add Class Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#cac4d0] w-full max-w-md p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#cac4d0]/60">
              <h2 className="text-base font-bold text-[#1d1b20]">Add Classroom Stream</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#79747e] hover:text-[#1d1b20]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddClass} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Grade Level *"
                  value={newGrade}
                  onChange={(e) => setNewGrade(e.target.value)}
                  placeholder="e.g., Grade 5"
                />

                <InputField
                  label="Section Code *"
                  value={newSection}
                  onChange={(e) => setNewSection(e.target.value)}
                  placeholder="e.g., 5B"
                />
              </div>

              <InputField
                label="Classroom Teacher Full Name *"
                value={newTeacher}
                onChange={(e) => setNewTeacher(e.target.value)}
                placeholder="e.g., Mrs. D. Wickramasinghe"
              />

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Room Location"
                  value={newRoom}
                  onChange={(e) => setNewRoom(e.target.value)}
                  placeholder="Room 214"
                />

                <InputField
                  label="Student Capacity"
                  type="number"
                  value={newCapacity}
                  onChange={(e) => setNewCapacity(parseInt(e.target.value) || 40)}
                />
              </div>

              <div className="pt-4 border-t border-[#cac4d0]/60 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-[#cac4d0] text-[#1d1b20] text-xs font-semibold rounded-lg hover:bg-[#f3edf7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6750a4] text-white text-xs font-semibold rounded-lg hover:bg-[#533f85]"
                >
                  Create Stream
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

