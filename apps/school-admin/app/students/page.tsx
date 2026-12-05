'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { DataTable, Column, StatusChip, InputField } from '@student-care/shared-ui';
import { mockStudents, StudentRecord } from '@/lib/mock-data/school-data';

export default function StudentsDirectoryPage() {
  const [students, setStudents] = useState<StudentRecord[]>(mockStudents);
  const [search, setSearch] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Add Student Form State
  const [newName, setNewName] = useState('');
  const [newAdmissionNo, setNewAdmissionNo] = useState('');
  const [newGrade, setNewGrade] = useState('Grade 04');
  const [newSection, setNewSection] = useState('04B');
  const [newGuardianName, setNewGuardianName] = useState('');
  const [newGuardianPhone, setNewGuardianPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredStudents = useMemo(() => {
    return students.filter((stu) => {
      const matchesSearch =
        search === '' ||
        stu.name.toLowerCase().includes(search.toLowerCase()) ||
        stu.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
        stu.guardianName.toLowerCase().includes(search.toLowerCase());

      const matchesGrade = selectedGrade === 'ALL' || stu.grade === selectedGrade;

      return matchesSearch && matchesGrade;
    });
  }, [students, search, selectedGrade]);

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(start, start + itemsPerPage);
  }, [filteredStudents, currentPage]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newAdmissionNo.trim() || !newGuardianName.trim() || !newGuardianPhone.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }

    const newStudent: StudentRecord = {
      id: `stu-${Date.now()}`,
      admissionNo: newAdmissionNo.trim().toUpperCase(),
      name: newName.trim(),
      gender: 'MALE',
      grade: newGrade,
      section: newSection,
      rollNo: students.filter((s) => s.section === newSection).length + 1,
      dob: '2016-01-01',
      guardianName: newGuardianName.trim(),
      guardianPhone: newGuardianPhone.trim(),
      guardianRelation: 'Guardian',
      address: 'Colombo, Sri Lanka',
      attendanceRate: 100,
      todayStatus: 'PRESENT',
      status: 'ACTIVE',
    };

    setStudents([newStudent, ...students]);
    setShowAddModal(false);
    setNewName('');
    setNewAdmissionNo('');
    setNewGuardianName('');
    setNewGuardianPhone('');
    setFormError('');
    setToastMessage(`Student ${newStudent.name} admitted successfully.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const columns: Column<StudentRecord>[] = [
    {
      key: 'name',
      header: 'Student Name & Admission No',
      render: (stu) => (
        <div className="flex flex-col">
          <Link
            href={`/students/${stu.admissionNo}`}
            className="font-medium text-sm text-[#202124] hover:text-[#1a73e8] transition-colors"
          >
            {stu.name}
          </Link>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-[#5f6368]">
            <span className="font-mono bg-[#f1f3f4] px-2 py-0.5 rounded-full border border-[#dadce0]">
              {stu.admissionNo}
            </span>
            <span>•</span>
            <span>Roll #{stu.rollNo}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'section',
      header: 'Grade & Stream',
      render: (stu) => (
        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
          {stu.section}
        </span>
      ),
    },
    {
      key: 'guardianName',
      header: 'Guardian & Contact',
      render: (stu) => (
        <div className="flex flex-col text-xs">
          <span className="font-medium text-[#202124]">{stu.guardianName}</span>
          <span className="text-[#5f6368] font-mono">{stu.guardianPhone}</span>
        </div>
      ),
    },
    {
      key: 'attendanceRate',
      header: 'Attendance %',
      align: 'right',
      render: (stu) => (
        <span
          className={`font-medium text-xs ${
            stu.attendanceRate >= 90 ? 'text-[#137333]' : 'text-[#c5221f]'
          }`}
        >
          {stu.attendanceRate}%
        </span>
      ),
    },
    {
      key: 'todayStatus',
      header: 'Today',
      align: 'center',
      render: (stu) => (
        <StatusChip
          status={
            stu.todayStatus === 'PRESENT'
              ? 'Present'
              : stu.todayStatus === 'ABSENT'
              ? 'Absent'
              : stu.todayStatus === 'LATE'
              ? 'Late'
              : 'Excused'
          }
        />
      ),
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right',
      render: (stu) => (
        <Link
          href={`/students/${stu.admissionNo}`}
          className="px-3.5 py-1 text-xs font-medium text-[#1a73e8] bg-[#e8f0fe] hover:bg-[#d2e3fc] rounded-full transition-colors"
        >
          Profile →
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title & Add Student Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#dadce0]">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] tracking-tight">Student Directory</h1>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Enroll New Student</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8]">✕</button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#dadce0] flex flex-col md:flex-row items-center justify-between gap-3 shadow-none">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search student name, admission no, or guardian..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-[#f1f3f4] border border-transparent rounded-full text-[#202124] placeholder-[#5f6368] focus:bg-white focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20 transition-all"
          />
          <svg
            className="w-4 h-4 text-[#5f6368] absolute left-3 top-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-medium text-[#5f6368]">Grade:</span>
          {['ALL', 'Grade 04', 'Grade 07', 'Grade 10', 'Grade 12'].map((g) => (
            <button
              key={g}
              onClick={() => {
                setSelectedGrade(g);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                selectedGrade === g
                  ? 'bg-[#1a73e8] text-white shadow-none'
                  : 'bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8f0fe] hover:text-[#1a73e8]'
              }`}
            >
              {g === 'ALL' ? 'All Grades' : g}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={paginatedStudents}
        keyExtractor={(item) => item.id}
        emptyMessage="No students match the criteria."
        pagination={{
          currentPage,
          totalPages,
          totalItems: filteredStudents.length,
          itemsPerPage,
          onPageChange: (p) => setCurrentPage(p),
        }}
      />

      {/* Add Student Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-3xl border border-[#dadce0] w-full max-w-lg p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#dadce0]">
              <h2 className="text-base font-medium text-[#202124]">Enroll New Student</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#5f6368] hover:text-[#202124] p-1 rounded-full hover:bg-[#f1f3f4]"
              >
                ✕
              </button>
            </div>

            {formError && (
              <p className="text-xs text-[#c5221f] bg-[#fce8e6] p-2.5 rounded-xl border border-[#fce8e6]">
                {formError}
              </p>
            )}

            <form onSubmit={handleAddStudent} className="space-y-3">
              <InputField
                label="Full Student Name *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Kaveen Gunasekera"
              />

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Admission Number *"
                  value={newAdmissionNo}
                  onChange={(e) => setNewAdmissionNo(e.target.value)}
                  placeholder="e.g., AC-2022-5100"
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#5f6368]">Class Stream</label>
                  <select
                    value={newSection}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewSection(val);
                      if (val.startsWith('04')) setNewGrade('Grade 04');
                      else if (val.startsWith('07')) setNewGrade('Grade 07');
                      else if (val.startsWith('10')) setNewGrade('Grade 10');
                      else if (val.startsWith('12')) setNewGrade('Grade 12');
                    }}
                    className="px-3 py-2 text-xs bg-white border border-[#dadce0] rounded-lg text-[#202124] focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20"
                  >
                    <option value="04B">Grade 04B (Mrs. S. Perera)</option>
                    <option value="07A">Grade 07A (Mr. B. Dissanayake)</option>
                    <option value="10C">Grade 10C (Mrs. K. Wickrama)</option>
                    <option value="12 Science A">Grade 12 Science A</option>
                  </select>
                </div>
              </div>

              <InputField
                label="Primary Guardian Full Name *"
                value={newGuardianName}
                onChange={(e) => setNewGuardianName(e.target.value)}
                placeholder="e.g., Samantha Gunasekera"
              />

              <InputField
                label="Guardian Contact Phone (for Parental Account App Link) *"
                value={newGuardianPhone}
                onChange={(e) => setNewGuardianPhone(e.target.value)}
                placeholder="+94 77 123 4567"
              />

              <div className="pt-4 border-t border-[#dadce0] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2 border border-[#dadce0] text-[#202124] text-xs font-medium rounded-full hover:bg-[#f1f3f4]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1a73e8] text-white text-xs font-medium rounded-full hover:bg-[#1557b0]"
                >
                  Enroll Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

