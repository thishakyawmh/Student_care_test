'use client';

import React, { useState } from 'react';
import { DataTable, Column } from '@student-care/shared-ui';
import { mockStudents } from '@/lib/mock-data/school-data';

export default function GuardiansDirectoryPage() {
  const [search, setSearch] = useState('');

  const guardiansList = mockStudents.map((s) => ({
    id: s.id,
    guardianName: s.guardianName,
    guardianPhone: s.guardianPhone,
    guardianRelation: s.guardianRelation,
    studentName: s.name,
    admissionNo: s.admissionNo,
    section: s.section,
    address: s.address,
  }));

  const filteredGuardians = guardiansList.filter(
    (g) =>
      search === '' ||
      g.guardianName.toLowerCase().includes(search.toLowerCase()) ||
      g.guardianPhone.includes(search) ||
      g.studentName.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<typeof guardiansList[0]>[] = [
    {
      key: 'guardianName',
      header: 'Guardian & Relationship',
      render: (g) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[#1f1f1f]">{g.guardianName}</span>
          <span className="text-xs text-[#444746]">{g.guardianRelation}</span>
        </div>
      ),
    },
    {
      key: 'studentName',
      header: 'Linked Student & Stream',
      render: (g) => (
        <div className="flex flex-col">
          <span className="font-medium text-xs text-[#1f1f1f]">{g.studentName}</span>
          <div className="flex items-center gap-1.5 text-[11px] text-[#444746] mt-0.5">
            <span className="font-mono">{g.admissionNo}</span>
            <span>•</span>
            <span className="bg-[#d3e3fd] text-[#041e49] px-2 py-0.5 rounded-full font-medium">{g.section}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'guardianPhone',
      header: 'Contact Phone Number',
      render: (g) => <span className="font-mono text-xs text-[#1f1f1f]">{g.guardianPhone}</span>,
    },
    {
      key: 'address',
      header: 'Residential Address',
      render: (g) => <span className="text-xs text-[#444746] truncate max-w-xs block">{g.address}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Parent & Guardian Directory</h1>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)]">
        <div className="relative max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guardian name, phone, or student name..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#f0f4f9] border border-transparent rounded-full text-[#1f1f1f] placeholder-[#747775] focus:bg-white focus:border-[#0b57d0] focus:outline-none focus:ring-2 focus:ring-[#0b57d0]/15 transition-all"
          />
          <svg
            className="w-4 h-4 text-[#444746] absolute left-3.5 top-2.5"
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

