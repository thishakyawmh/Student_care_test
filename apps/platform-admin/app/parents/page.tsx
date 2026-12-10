'use client';

import React, { useState } from 'react';
import { DataTable, Column, StatusChip, ConfirmationModal, InputField } from '@student-care/shared-ui';
import { mockParents, ParentAccountItem } from '@/lib/mock-data/platform-data';

export default function ParentAccountsPage() {
  const [parents, setParents] = useState<ParentAccountItem[]>(mockParents);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedParent, setSelectedParent] = useState<ParentAccountItem | null>(null);
  const [detailParent, setDetailParent] = useState<ParentAccountItem | null>(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleExportReport = () => {
    const header = ['Name', 'NIC', 'Phone', 'Status', 'Students', 'Schools', 'Last Login'];
    const rows = filteredParents.map((p) => [
      p.name,
      p.nic,
      p.phone,
      p.status,
      p.studentNames.join('; '),
      p.schools.join('; '),
      p.lastLogin,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'parent-linkage-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    setToastMessage(`Exported ${filteredParents.length} parent account records to CSV.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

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
          <span className="font-medium text-sm text-[#1f1f1f]">{p.name}</span>
          <div className="flex items-center gap-2 text-xs text-[#444746]">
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
                className="inline-block text-xs font-medium text-[#0b57d0] bg-[#d3e3fd] px-2.5 py-0.5 rounded-full border border-[#c2d7fa]"
              >
                {s} ({p.schools[idx] || p.schools[0]})
              </span>
            ))}
          </div>
        ) : (
          <span className="text-xs text-[#444746] italic">No students linked yet</span>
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
      render: (p) => <span className="text-xs text-[#444746]">{p.lastLogin}</span>,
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
              className="px-3.5 py-1 text-xs font-medium text-white bg-[#0b57d0] hover:bg-[#0842a0] rounded-full transition-colors"
            >
              Verify OTP
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDetailParent(p)}
              className="px-3.5 py-1 text-xs font-medium text-[#444746] bg-[#f0f4f9] hover:bg-[#d3e3fd] hover:text-[#0b57d0] rounded-full transition-colors"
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Parent Accounts & Student Linkage</h1>
          <p className="text-sm text-[#444746]">
            Monitor mobile parent app account adoption, National Identity Card (NIC) verification, and OTP states.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportReport}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#e2e7ee] text-[#1f1f1f] text-sm font-medium rounded-full hover:bg-[#e2e7ee] transition-colors shadow-none"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Linkage Report</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl border border-[#c2d7fa] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#0b57d0]">✕</button>
        </div>
      )}

      {/* Search and Status Filters */}
      <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] flex flex-col md:flex-row items-center justify-between gap-3 shadow-none">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search parent name, phone, NIC or student..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-[#f0f4f9] border border-transparent rounded-full text-[#1f1f1f] placeholder-[#747775] focus:bg-white focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20 transition-all"
          />
          <svg
            className="w-4 h-4 text-[#444746] absolute left-3 top-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-medium text-[#444746]">Status:</span>
          {['ALL', 'VERIFIED', 'PENDING_OTP', 'UNLINKED'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1 text-xs font-medium rounded-full transition-colors ${
                statusFilter === st
                  ? 'bg-[#0b57d0] text-white shadow-none'
                  : 'bg-[#f0f4f9] text-[#444746] hover:bg-[#d3e3fd] hover:text-[#0b57d0]'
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
        description={`Do you want to manually verify the account for ${selectedParent?.name} (${selectedParent?.phone})? This will immediately connect and activate the student profile for this parental mobile account.`}
        confirmLabel="Confirm Verification"
        cancelLabel="Cancel"
        onConfirm={confirmVerification}
        onClose={() => setShowVerifyModal(false)}
      />

      {/* Guardian Details Modal */}
      {detailParent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailParent(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="guardian-details-title"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-md p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
              <h2 id="guardian-details-title" className="text-base font-medium text-[#1f1f1f]">
                Guardian Account Details
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setDetailParent(null)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1 rounded-full hover:bg-[#e2e7ee]"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#444746]">Full Name</span>
                <span className="font-medium text-[#1f1f1f]">{detailParent.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#444746]">NIC</span>
                <span className="font-mono text-[#1f1f1f]">{detailParent.nic}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#444746]">Phone</span>
                <span className="font-medium text-[#1f1f1f]">{detailParent.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#444746]">Last Login</span>
                <span className="text-[#1f1f1f]">{detailParent.lastLogin}</span>
              </div>
              <div className="pt-2 border-t border-[#eff3f8]">
                <span className="text-[#444746] block mb-1.5">Linked Students</span>
                <div className="flex flex-wrap gap-1.5">
                  {detailParent.studentNames.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium text-[#0b57d0] bg-[#d3e3fd] px-2.5 py-0.5 rounded-full border border-[#c2d7fa]"
                    >
                      {s} ({detailParent.schools[idx] || detailParent.schools[0]})
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-[#e2e7ee] flex justify-end">
              <button
                type="button"
                onClick={() => setDetailParent(null)}
                className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

