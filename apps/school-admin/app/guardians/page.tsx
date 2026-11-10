'use client';

import React, { useState } from 'react';
import { DataTable, Column, StatusChip } from '@student-care/shared-ui';
import { mockStudents, StudentRecord } from '@/lib/mock-data/school-data';

export default function GuardiansDirectoryPage() {
  const [search, setSearch] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const guardiansList = mockStudents.map((s) => ({
    id: s.id,
    guardianName: s.guardianName,
    guardianPhone: s.guardianPhone,
    guardianRelation: s.guardianRelation,
    studentName: s.name,
    admissionNo: s.admissionNo,
    section: s.section,
    address: s.address,
    isLinked: true,
  }));

  const filteredGuardians = guardiansList.filter(
    (g) =>
      search === '' ||
      g.guardianName.toLowerCase().includes(search.toLowerCase()) ||
      g.guardianPhone.includes(search) ||
      g.studentName.toLowerCase().includes(search.toLowerCase())
  );

  const handleResendAppInvite = (guardianName: string, phone: string) => {
    setToastMessage(`Mobile app invitation link re-sent to ${guardianName} (${phone}).`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const columns: Column<typeof guardiansList[0]>[] = [
    {
      key: 'guardianName',
      header: 'Guardian & Relationship',
      render: (g) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[#202124]">{g.guardianName}</span>
          <span className="text-xs text-[#5f6368]">{g.guardianRelation}</span>
        </div>
      ),
    },
    {
      key: 'studentName',
      header: 'Linked Student & Stream',
      render: (g) => (
        <div className="flex flex-col">
          <span className="font-medium text-xs text-[#202124]">{g.studentName}</span>
          <div className="flex items-center gap-1.5 text-[11px] text-[#5f6368] mt-0.5">
            <span className="font-mono">{g.admissionNo}</span>
            <span>•</span>
            <span className="bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded-full font-medium">{g.section}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'guardianPhone',
      header: 'Contact Phone Number',
      render: (g) => <span className="font-mono text-xs text-[#202124]">{g.guardianPhone}</span>,
    },
    {
      key: 'address',
      header: 'Residential Address',
      render: (g) => <span className="text-xs text-[#5f6368] truncate max-w-xs block">{g.address}</span>,
    },
    {
      key: 'status',
      header: 'App Link Status',
      align: 'center',
      render: () => <StatusChip status="Active" label="Verified" />,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right',
      render: (g) => (
        <button
          onClick={() => handleResendAppInvite(g.guardianName, g.guardianPhone)}
          className="px-3.5 py-1 text-xs font-medium text-[#1a73e8] bg-[#e8f0fe] hover:bg-[#d2e3fc] rounded-full transition-colors"
        >
          Resend App Link
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#dadce0]">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] tracking-tight">Parent & Guardian Directory</h1>
          <p className="text-sm text-[#5f6368] mt-1">
            Emergency contact directory and verified mobile app caregiver links for Ananda College students.
          </p>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#dadce0]">
        <div className="relative max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guardian name, phone, or student name..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#f1f3f4] border border-transparent rounded-full focus:bg-white focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/20 transition-all text-[#202124]"
          />
          <svg
            className="w-4 h-4 text-[#5f6368] absolute left-3 top-2.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={filteredGuardians}
        keyExtractor={(item) => item.id}
        emptyMessage="No guardian records match your query."
      />
    </div>
  );
}

