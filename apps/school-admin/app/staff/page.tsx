'use client';

import React, { useState } from 'react';
import { DataTable, Column, StatusChip, InputField } from '@student-care/shared-ui';
import { mockTeachers, TeacherRecord } from '@/lib/mock-data/school-data';

export default function StaffDirectoryPage() {
  const [teachers, setTeachers] = useState<TeacherRecord[]>(mockTeachers);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New teacher form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [designation, setDesignation] = useState('Senior Teacher');
  const [subject, setSubject] = useState('Mathematics');

  const filteredTeachers = teachers.filter(
    (t) =>
      search === '' ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.designation.toLowerCase().includes(search.toLowerCase()) ||
      t.subjects.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newT: TeacherRecord = {
      id: `tch-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '+94 77 000 0000',
      designation: designation.trim(),
      subjects: [subject],
      assignedClasses: ['Grade 4B'],
      status: 'ACTIVE',
    };

    setTeachers([newT, ...teachers]);
    setShowAddModal(false);
    setName('');
    setEmail('');
    setPhone('');
    setToastMessage(`Teacher ${newT.name} added to staff roster.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const columns: Column<TeacherRecord>[] = [
    {
      key: 'name',
      header: 'Staff Member & Designation',
      render: (t) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[#202124]">{t.name}</span>
          <span className="text-xs text-[#1a73e8] font-medium">{t.designation}</span>
        </div>
      ),
    },
    {
      key: 'subjects',
      header: 'Subject Specializations',
      render: (t) => (
        <div className="flex flex-wrap gap-1">
          {t.subjects.map((sub) => (
            <span
              key={sub}
              className="text-[11px] bg-[#f1f3f4] text-[#5f6368] px-2.5 py-0.5 rounded-full border border-[#dadce0]"
            >
              {sub}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Contact Details',
      render: (t) => (
        <div className="flex flex-col text-xs">
          <span className="text-[#202124] font-medium">{t.email}</span>
          <span className="text-[#5f6368] font-mono">{t.phone}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (t) => (
        <StatusChip status={t.status === 'ACTIVE' ? 'Active' : 'Suspended'} />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#dadce0]">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] tracking-tight">Teaching & Academic Staff</h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Academic Staff</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8]">✕</button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#dadce0] shadow-none">
        <div className="relative max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search teacher by name, subject, or designation..."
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
      </div>

      {/* Staff Table */}
      <DataTable
        columns={columns}
        data={filteredTeachers}
        keyExtractor={(item) => item.id}
        emptyMessage="No staff members match the query."
      />

      {/* Add Staff Modal */}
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
            className="bg-white rounded-3xl border border-[#dadce0] w-full max-w-md p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#dadce0]">
              <h2 className="text-base font-medium text-[#202124]">Add Academic Staff Member</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#5f6368] hover:text-[#202124] p-1 rounded-full hover:bg-[#f1f3f4]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTeacher} className="space-y-3">
              <InputField
                label="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Mrs. Malini Senaratne"
              />

              <InputField
                label="Official School Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="m.senaratne@anandacollege.edu.lk"
              />

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Contact Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+94 77 123 4567"
                />

                <InputField
                  label="Designation"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="Assistant Teacher"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#5f6368]">Primary Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="px-3.5 py-2 text-xs bg-white border border-[#dadce0] rounded-lg text-[#202124] focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science">Science</option>
                  <option value="English">English</option>
                  <option value="Sinhala">Sinhala</option>
                  <option value="History">History</option>
                  <option value="Buddhism">Buddhism</option>
                </select>
              </div>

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
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

