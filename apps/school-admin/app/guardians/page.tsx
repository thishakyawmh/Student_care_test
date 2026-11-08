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
          <span className="font-semibold text-sm text-[#1d1b20]">{g.guardianName}</span>
          <span className="text-xs text-[#79747e]">{g.guardianRelation}</span>
        </div>
      ),
    },
    {
      key: 'studentName',
      header: 'Linked Student & Stream',
      render: (g) => (
        <div className="flex flex-col">
          <span className="font-semibold text-xs text-[#1d1b20]">{g.studentName}</span>
          <div className="flex items-center gap-1.5 text-[11px] text-[#79747e]">
            <span className="font-mono">{g.admissionNo}</span>
            <span>•</span>
            <span className="text-[#6750a4] font-medium">{g.section}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'guardianPhone',
      header: 'Contact Phone Number',
      render: (g) => <span className="font-mono text-xs text-[#1d1b20]">{g.guardianPhone}</span>,
    },
    {
      key: 'address',
      header: 'Residential Address',
      render: (g) => <span className="text-xs text-[#49454f] truncate max-w-xs block">{g.address}</span>,
    },
    {
      key: 'status',
      header: 'App Link Status',
      align: 'center',
      render: (g) => <StatusChip status="Active" label="Verified" />,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right',
      render: (g) => (
        <button
          onClick={() => handleResendAppInvite(g.guardianName, g.guardianPhone)}
          className="px-2.5 py-1 text-xs font-semibold text-[#6750a4] bg-[#f3edf7] hover:bg-[#eaddff] rounded-lg transition-colors"
        >
          Resend App Link
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Parent & Guardian Directory</h1>
          <p className="text-sm text-[#49454f]">
            Emergency contact directory and verified mobile app caregiver links for Ananda College students.
          </p>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#cac4d0]">
        <div className="relative max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guardian name, phone, or student name..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#f7f2fa] border border-[#cac4d0] rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6750a4]"
          />
          <svg
            className="w-4 h-4 text-[#49454f] absolute left-3 top-3"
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

