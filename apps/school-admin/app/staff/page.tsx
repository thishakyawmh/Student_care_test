'use client';

import React, { useState } from 'react';
import {
  DataTable,
  Column,
  StatusChip,
  InputField,
  ConfirmationModal,
} from '@student-care/shared-ui';
import { mockTeachers, TeacherRecord, StaffRole } from '@/lib/mock-data/school-data';

const STAFF_ROLES: StaffRole[] = [
  'Section Head',
  'Department Head',
  'Class Teacher',
  'Subject Teacher',
  'Assistant Teacher',
];

export default function StaffDirectoryPage() {
  const [teachers, setTeachers] = useState<TeacherRecord[]>(mockTeachers);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Role editing & removal modal state
  const [roleTarget, setRoleTarget] = useState<TeacherRecord | null>(null);
  const [selectedRole, setSelectedRole] = useState<StaffRole>('Subject Teacher');
  const [removeTarget, setRemoveTarget] = useState<TeacherRecord | null>(null);

  // New teacher form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [designation, setDesignation] = useState('Senior Teacher');
  const [newRole, setNewRole] = useState<StaffRole>('Subject Teacher');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredTeachers = teachers.filter(
    (t) =>
      search === '' ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.designation.toLowerCase().includes(search.toLowerCase()) ||
      t.role.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase())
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
      role: newRole,
      subjects: [],
      assignedClasses: ['Grade 4B'],
      status: 'ACTIVE',
    };

    setTeachers([newT, ...teachers]);
    setShowAddModal(false);
    setName('');
    setEmail('');
    setPhone('');
    setNewRole('Subject Teacher');
    showToast(`Teacher ${newT.name} added to staff roster.`);
  };

  const handleOpenChangeRole = (teacher: TeacherRecord) => {
    setRoleTarget(teacher);
    setSelectedRole(teacher.role);
  };

  const handleSaveRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleTarget) return;

    setTeachers((prev) =>
      prev.map((t) => (t.id === roleTarget.id ? { ...t, role: selectedRole } : t))
    );
    showToast(`Updated role for ${roleTarget.name} to ${selectedRole}.`);
    setRoleTarget(null);
  };

  const handleConfirmRemove = () => {
    if (!removeTarget) return;
    const removedName = removeTarget.name;
    setTeachers((prev) => prev.filter((t) => t.id !== removeTarget.id));
    setRemoveTarget(null);
    showToast(`Removed ${removedName} from the staff directory.`);
  };

  const columns: Column<TeacherRecord>[] = [
    {
      key: 'name',
      header: 'Staff Member & Designation',
      render: (t) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[#1f1f1f]">{t.name}</span>
          <span className="text-xs text-[#0b57d0] font-medium">{t.designation}</span>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (t) => (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#d3e3fd] text-[#041e49]">
          {t.role}
        </span>
      ),
    },
    {
      key: 'contact',
      header: 'Contact Details',
      render: (t) => (
        <div className="flex flex-col text-xs">
          <span className="text-[#1f1f1f] font-medium">{t.email}</span>
          <span className="text-[#444746] font-mono">{t.phone}</span>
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
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (t) => (
        <div className="inline-flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleOpenChangeRole(t)}
            title="Change Role"
            aria-label={`Change role for ${t.name}`}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#d3e3fd] text-[#041e49] hover:bg-[#c2d7fa] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setRemoveTarget(t)}
            title="Remove Staff"
            aria-label={`Remove ${t.name}`}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#fce8e6] text-[#c5221f] hover:bg-[#fad2cf] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Teaching & Academic Staff</h1>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-[0_1px_2px_rgba(11,87,208,0.2)]"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Academic Staff</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl flex items-center justify-between">
          <span>{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage(null)}
            className="text-[#041e49] hover:opacity-75"
          >
            ✕
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)]">
        <div className="relative max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search teacher by name, designation, or role..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#f0f4f9] border border-transparent rounded-full text-[#1f1f1f] placeholder-[#747775] focus:bg-white focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/15 transition-all"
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
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-md p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-[#1f1f1f]">Add Academic Staff Member</h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowAddModal(false)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1.5 rounded-full hover:bg-[#f0f4f9]"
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
                <label className="text-xs font-medium text-[#1f1f1f]">Role</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as StaffRole)}
                  className="h-11 px-3.5 text-sm bg-white border border-[#c4c7c5] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/15"
                >
                  {STAFF_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2 border border-[#c4c7c5] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#f0f4f9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                >
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Role Modal */}
      {roleTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRoleTarget(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-sm p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-medium text-[#1f1f1f]">Change Staff Role</h2>
                <p className="text-xs text-[#444746] mt-0.5">{roleTarget.name}</p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setRoleTarget(null)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1.5 rounded-full hover:bg-[#f0f4f9]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveRole} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#1f1f1f]">Assigned Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as StaffRole)}
                  className="h-11 px-3.5 text-sm bg-white border border-[#c4c7c5] rounded-xl text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/15"
                >
                  {STAFF_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setRoleTarget(null)}
                  className="px-5 py-2 border border-[#c4c7c5] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#f0f4f9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                >
                  Update Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Remove Staff Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!removeTarget}
        title="Remove Staff Member"
        description={
          removeTarget
            ? `Are you sure you want to remove ${removeTarget.name} from the teaching & academic staff directory?`
            : ''
        }
        confirmLabel="Remove"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmRemove}
        onClose={() => setRemoveTarget(null)}
      />
    </div>
  );
}

