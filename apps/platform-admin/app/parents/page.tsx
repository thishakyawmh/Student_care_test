'use client';

import React, { useState } from 'react';
import { DataTable, Column, StatusChip, ConfirmationModal, InputField } from '@student-care/shared-ui';
import { mockParents, ParentAccountItem } from '@/lib/mock-data/platform-data';

export default function ParentAccountsPage() {
  const [parents, setParents] = useState<ParentAccountItem[]>(mockParents);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedParent, setSelectedParent] = useState<ParentAccountItem | null>(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredParents = parents.filter((p) => {
    const matchesSearch =
      search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) ||
      p.nic.includes(search) ||
      p.studentNames.some((s) => s.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleVerify = (parent: ParentAccountItem) => {
    setSelectedParent(parent);
    setShowVerifyModal(true);
  };

  const confirmVerification = () => {
    if (selectedParent) {
      setParents((prev) =>
        prev.map((p) => (p.id === selectedParent.id ? { ...p, status: 'VERIFIED' } : p))
      );
      setToastMessage(`Parent identity successfully verified for ${selectedParent.name}.`);
      setShowVerifyModal(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const columns: Column<ParentAccountItem>[] = [
    {
      key: 'name',
      header: 'Parent / Guardian',
      render: (p) => (
        <div className="flex flex-col">
          <span className="font-semibold text-sm text-[#1d1b20]">{p.name}</span>
          <div className="flex items-center gap-2 text-xs text-[#79747e]">
            <span>NIC: {p.nic}</span>
            <span>•</span>
            <span>{p.phone}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'linkedStudents',
      header: 'Linked Students & Schools',
      render: (p) =>
        p.studentNames.length > 0 ? (
          <div className="flex flex-col gap-1">
            {p.studentNames.map((s, idx) => (
              <span
                key={idx}
                className="inline-block text-xs font-medium text-[#21005d] bg-[#f3edf7] px-2 py-0.5 rounded border border-[#cac4d0]/40"
              >
                {s} ({p.schools[idx] || p.schools[0]})
              </span>
            ))}
          </div>
        ) : (
          <span className="text-xs text-[#79747e] italic">No students linked yet</span>
        ),
    },
    {
      key: 'status',
      header: 'Link Status',
      align: 'center',
      render: (p) => (
        <StatusChip
          status={p.status === 'VERIFIED' ? 'Active' : p.status === 'PENDING_OTP' ? 'Pending' : 'Suspended'}
        />
      ),
    },
    {
      key: 'lastLogin',
      header: 'Last Mobile Login',
      align: 'right',
      render: (p) => <span className="text-xs text-[#79747e]">{p.lastLogin}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (p) => (
        <div className="flex items-center justify-end gap-1.5">
          {p.status !== 'VERIFIED' ? (
            <button
              onClick={() => handleVerify(p)}
              className="px-2.5 py-1 text-xs font-semibold text-[#6750a4] bg-[#eaddff] hover:bg-[#6750a4] hover:text-white rounded-lg transition-colors"
            >
              Verify OTP
            </button>
          ) : (
            <button
              onClick={() => alert(`Details for guardian ${p.name} loaded.`)}
              className="px-2.5 py-1 text-xs font-medium text-[#49454f] bg-[#f7f2fa] hover:bg-[#f3edf7] rounded-lg transition-colors"
            >
              Details
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Parent Accounts & Student Linkage</h1>
          <p className="text-sm text-[#49454f]">
            Monitor mobile parent app account adoption, National Identity Card (NIC) verification, and OTP states.
          </p>
        </div>
        <button
          onClick={() => alert('Exporting parent linkage report as CSV...')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#cac4d0] text-[#1d1b20] text-sm font-semibold rounded-lg hover:bg-[#f3edf7] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Linkage Report</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Search and Status Filters */}
      <div className="bg-white p-4 rounded-xl border border-[#cac4d0] flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search parent name, phone, NIC or student..."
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

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold text-[#49454f]">Status:</span>
          {['ALL', 'VERIFIED', 'PENDING_OTP', 'UNLINKED'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                statusFilter === st
                  ? 'bg-[#6750a4] text-white'
                  : 'bg-[#f3edf7] text-[#49454f] hover:bg-[#eaddff]'
              }`}
            >
              {st === 'ALL' ? 'All Accounts' : st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Parents DataTable */}
      <DataTable
        columns={columns}
        data={filteredParents}
        keyExtractor={(p) => p.id}
        emptyMessage="No parent accounts found matching the search criteria."
      />

      {/* Verification Confirmation Modal */}
      <ConfirmationModal
        isOpen={showVerifyModal}
        title="Confirm Manual Parent Verification"
        description={`Do you want to manually verify the account for ${selectedParent?.name} (${selectedParent?.phone})? This will bypass SMS OTP and link the student profile to the mobile app.`}
        confirmLabel="Confirm Verification"
        cancelLabel="Cancel"
        onConfirm={confirmVerification}
        onClose={() => setShowVerifyModal(false)}
      />
    </div>
  );
}

