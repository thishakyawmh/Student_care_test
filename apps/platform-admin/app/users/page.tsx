'use client';

import React, { useState } from 'react';
import { DataTable, Column, StatusChip, ConfirmationModal, InputField } from '@student-care/shared-ui';
import { mockPlatformUsers, PlatformUserItem } from '@/lib/mock-data/platform-data';

export default function PlatformUsersPage() {
  const [users, setUsers] = useState<PlatformUserItem[]>(mockPlatformUsers);
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState('ALL');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [managingUser, setManagingUser] = useState<PlatformUserItem | null>(null);
  const [manageRole, setManageRole] = useState<PlatformUserItem['role']>('PLATFORM_ADMIN');
  const [manageStatus, setManageStatus] = useState<PlatformUserItem['status']>('ACTIVE');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Invite Form State
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'SUPER_ADMIN' | 'PLATFORM_ADMIN' | 'SUPPORT_AGENT' | 'AUDITOR'>('PLATFORM_ADMIN');
  const [inviteDept, setInviteDept] = useState('');
  const [invitePhone, setInvitePhone] = useState('');
  const [inviteError, setInviteError] = useState('');

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      search === '' ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase());

    const matchesRole = selectedRole === 'ALL' || u.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim() || !inviteEmail.includes('@')) {
      setInviteError('Please provide a valid full name and work email address.');
      return;
    }

    const newUser: PlatformUserItem = {
      id: `usr-00${users.length + 1}`,
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      status: 'INVITED',
      phone: invitePhone.trim() || '+94 77 000 0000',
      department: inviteDept.trim() || 'Platform Administration',
      lastActive: 'Invitation sent just now',
    };

    setUsers([newUser, ...users]);
    setShowInviteModal(false);
    setInviteName('');
    setInviteEmail('');
    setInviteDept('');
    setInvitePhone('');
    setInviteError('');
    setToastMessage(`Invitation successfully dispatched to ${newUser.email}`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#fce8e6] text-[#c5221f] border border-[#fce8e6]">Super Admin</span>;
      case 'PLATFORM_ADMIN':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#d3e3fd] text-[#041e49] border border-[#c2d7fa]">Platform Admin</span>;
      case 'AUDITOR':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#fef7e0] text-[#b06000] border border-[#fef7e0]">Auditor</span>;
      case 'SUPPORT_AGENT':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f0f4f9] text-[#444746] border border-[#e2e7ee]">Support Specialist</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f0f4f9] text-[#444746]">{role}</span>;
    }
  };

  const columns: Column<PlatformUserItem>[] = [
    {
      key: 'name',
      header: 'Administrator & Email',
      render: (u) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[#1f1f1f]">{u.name}</span>
          <span className="text-xs text-[#444746]">{u.email}</span>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'System Role',
      render: (u) => getRoleBadge(u.role),
    },
    {
      key: 'department',
      header: 'Department / Authority',
      render: (u) => <span className="text-xs text-[#444746]">{u.department}</span>,
    },
    {
      key: 'status',
      header: 'Account Status',
      align: 'center',
      render: (u) => (
        <StatusChip
          status={u.status === 'ACTIVE' ? 'Active' : u.status === 'INVITED' ? 'Pending' : 'Suspended'}
        />
      ),
    },
    {
      key: 'lastActive',
      header: 'Last Active',
      align: 'right',
      render: (u) => <span className="text-xs text-[#444746]">{u.lastActive}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right',
      render: (u) => (
        <button
          type="button"
          onClick={() => {
            setManagingUser(u);
            setManageRole(u.role);
            setManageStatus(u.status);
          }}
          className="px-3 py-1 text-xs font-medium text-[#0b57d0] bg-[#d3e3fd] hover:bg-[#c2d7fa] rounded-full transition-colors"
        >
          Manage
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Platform Users & Permissions</h1>
          <p className="text-sm text-[#444746]">
            Manage platform-level staff, system auditors, and assign role-based access controls.
          </p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-none"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
          <span>Invite New Administrator</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl border border-[#c2d7fa] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#0b57d0]">✕</button>
        </div>
      )}

      {/* Role explanation cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 bg-white border border-[#e2e7ee] rounded-2xl text-xs space-y-1 shadow-none">
          <span className="font-medium text-[#c5221f]">Super Administrator</span>
          <p className="text-[#444746] text-[11px]">
            Unrestricted governance, security policies, and access to all platform audit logs.
          </p>
        </div>
        <div className="p-4 bg-white border border-[#e2e7ee] rounded-2xl text-xs space-y-1 shadow-none">
          <span className="font-medium text-[#0b57d0]">Platform Administrator</span>
          <p className="text-[#444746] text-[11px]">
            School provisioning, approval of registrations, and operational oversight.
          </p>
        </div>
        <div className="p-4 bg-white border border-[#e2e7ee] rounded-2xl text-xs space-y-1 shadow-none">
          <span className="font-medium text-[#1f1f1f]">Quality Auditor</span>
          <p className="text-[#444746] text-[11px]">
            Read-only access across national attendance records and exam publications.
          </p>
        </div>
        <div className="p-4 bg-white border border-[#e2e7ee] rounded-2xl text-xs space-y-1 shadow-none">
          <span className="font-medium text-[#444746]">Support Specialist</span>
          <p className="text-[#444746] text-[11px]">
            School administrator invitation troubleshooting and parent link verification.
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] flex flex-col md:flex-row items-center justify-between gap-3 shadow-none">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search administrator name, email, department..."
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
          <span className="text-xs font-medium text-[#444746]">Role:</span>
          {['ALL', 'SUPER_ADMIN', 'PLATFORM_ADMIN', 'AUDITOR', 'SUPPORT_AGENT'].map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                selectedRole === role
                  ? 'bg-[#0b57d0] text-white shadow-none'
                  : 'bg-[#f0f4f9] text-[#444746] hover:bg-[#d3e3fd] hover:text-[#0b57d0]'
              }`}
            >
              {role === 'ALL' ? 'All Roles' : role.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Users DataTable */}
      <DataTable
        columns={columns}
        data={filteredUsers}
        keyExtractor={(u) => u.id}
        emptyMessage="No administrators match the search criteria."
      />

      {/* Invite Modal */}
      {showInviteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowInviteModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-admin-title"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-lg p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
              <h2 id="invite-admin-title" className="text-base font-medium text-[#1f1f1f]">
                Invite Platform Administrator
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowInviteModal(false)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1 rounded-full hover:bg-[#e2e7ee]"
              >
                ✕
              </button>
            </div>

            {inviteError && (
              <p className="text-xs text-[#c5221f] bg-[#fce8e6] p-2.5 rounded-xl border border-[#fce8e6]">
                {inviteError}
              </p>
            )}

            <form onSubmit={handleSendInvite} className="space-y-3">
              <InputField
                label="Full Name *"
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                placeholder="e.g., Dilini Wickramasinghe"
              />

              <InputField
                label="Official Work Email *"
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="dilini.w@studentcare.lk"
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#444746]">Assigned Role</label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as PlatformUserItem['role'])}
                    className="px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                  >
                    <option value="PLATFORM_ADMIN">Platform Administrator</option>
                    <option value="AUDITOR">System Auditor</option>
                    <option value="SUPPORT_AGENT">Support Specialist</option>
                    <option value="SUPER_ADMIN">Super Administrator</option>
                  </select>
                </div>

                <InputField
                  label="Contact Phone"
                  value={invitePhone}
                  onChange={(e) => setInvitePhone(e.target.value)}
                  placeholder="+94 77 123 4567"
                />
              </div>

              <InputField
                label="Department / Unit"
                value={inviteDept}
                onChange={(e) => setInviteDept(e.target.value)}
                placeholder="e.g., Platform Operations & ICT Unit"
              />

              <div className="pt-4 border-t border-[#e2e7ee] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-5 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage User Permissions Modal */}
      {managingUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setManagingUser(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="manage-user-title"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-md p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
              <div>
                <h2 id="manage-user-title" className="text-base font-medium text-[#1f1f1f]">
                  Manage User Permissions
                </h2>
                <p className="text-xs text-[#444746] mt-0.5">{managingUser.name} ({managingUser.email})</p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setManagingUser(null)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1 rounded-full hover:bg-[#e2e7ee]"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="font-medium text-[#444746]">Assigned Role</label>
                <select
                  value={manageRole}
                  onChange={(e) => setManageRole(e.target.value as PlatformUserItem['role'])}
                  className="px-3.5 py-2 bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0]"
                >
                  <option value="PLATFORM_ADMIN">Platform Administrator</option>
                  <option value="AUDITOR">Quality Auditor</option>
                  <option value="SUPPORT_AGENT">Support Specialist</option>
                  <option value="SUPER_ADMIN">Super Administrator</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-medium text-[#444746]">Account Status</label>
                <select
                  value={manageStatus}
                  onChange={(e) => setManageStatus(e.target.value as PlatformUserItem['status'])}
                  className="px-3.5 py-2 bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0]"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INVITED">Invited</option>
                  <option value="DISABLED">Disabled</option>
                </select>
              </div>
            </div>
            <div className="pt-4 border-t border-[#e2e7ee] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setManagingUser(null)}
                className="px-4 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsers((prev) =>
                    prev.map((item) =>
                      item.id === managingUser.id ? { ...item, role: manageRole, status: manageStatus } : item
                    )
                  );
                  setToastMessage(`Updated role & status for ${managingUser.name}.`);
                  setManagingUser(null);
                  setTimeout(() => setToastMessage(null), 4000);
                }}
                className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

