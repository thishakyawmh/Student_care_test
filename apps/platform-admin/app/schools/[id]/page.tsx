'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { StatusChip, StatCard, ConfirmationModal } from '@student-care/shared-ui';
import { mockSchools } from '@/lib/mock-data/platform-data';

export default function SchoolDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const schoolId = params?.id as string;

  const school = mockSchools.find((s) => s.id === schoolId);
  const [currentStatus, setCurrentStatus] = useState<'Active' | 'Pending' | 'Suspended'>(
    school?.status ?? 'Active'
  );
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<'Active' | 'Pending' | 'Suspended'>('Active');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!school) {
    return (
      <div className="bg-white rounded-2xl border border-[#dadce0] p-8 text-center space-y-4 max-w-lg mx-auto my-12">
        <h1 className="text-xl font-medium text-[#202124]">School Not Found</h1>
        <p className="text-sm text-[#5f6368]">
          No school record matches ID <span className="font-mono text-[#202124]">{schoolId}</span>.
        </p>
        <Link
          href="/schools"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors"
        >
          Back to Schools Directory
        </Link>
      </div>
    );
  }

  const handleStatusChangeRequest = (newStatus: 'Active' | 'Pending' | 'Suspended') => {
    setPendingStatus(newStatus);
    setShowStatusModal(true);
  };

  const confirmStatusChange = () => {
    setCurrentStatus(pendingStatus);
    setShowStatusModal(false);
    setToastMessage(`School status successfully updated to ${pendingStatus}.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Back button and breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/schools"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a73e8] hover:underline"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Schools Directory</span>
        </Link>
        <span className="text-xs font-mono text-[#5f6368] bg-[#f1f3f4] px-3 py-1 rounded-full border border-[#dadce0]">
          ID: {school.id}
        </span>
      </div>

      {/* Success Toast */}
      {toastMessage && (
        <div className="p-3.5 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8]">✕</button>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center font-medium text-2xl border border-[#d2e3fc] flex-shrink-0">
            {school.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-normal text-[#202124]">{school.name}</h1>
              <StatusChip status={currentStatus} />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5f6368]">
              <span className="font-mono bg-[#f1f3f4] px-2.5 py-0.5 rounded-full border border-[#dadce0]">
                {school.code}
              </span>
              <span>•</span>
              <span>{school.category}</span>
              <span>•</span>
              <span>{school.province} Province</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {currentStatus === 'Active' ? (
            <button
              onClick={() => handleStatusChangeRequest('Suspended')}
              className="px-4 py-2 text-xs font-medium rounded-full bg-[#fce8e6] text-[#c5221f] hover:bg-[#c5221f] hover:text-white transition-colors"
            >
              Suspend School
            </button>
          ) : (
            <button
              onClick={() => handleStatusChangeRequest('Active')}
              className="px-5 py-2 text-xs font-medium rounded-full bg-[#1a73e8] text-white hover:bg-[#1557b0] transition-colors shadow-none"
            >
              Approve & Activate
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setToastMessage(`School admin access link generated for ${school.name}.`);
              setTimeout(() => setToastMessage(null), 4000);
            }}
            className="px-4 py-2 text-xs font-medium rounded-full bg-white border border-[#dadce0] text-[#202124] hover:bg-[#f1f3f4] transition-colors"
          >
            Manage Administrators
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Enrolled Students"
          value={school.totalStudents.toLocaleString()}
          subtitle="Grades 1 through 13"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          }
        />
        <StatCard
          title="Teaching Staff"
          value={school.totalTeachers}
          subtitle={`Student-Teacher ratio ~${Math.round(school.totalStudents / school.totalTeachers)}:1`}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        />
        <StatCard
          title="Classrooms & Streams"
          value={school.totalClassrooms}
          subtitle="Average 42 students/class"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
        <StatCard
          title="Daily Attendance Rate"
          value="95.2%"
          subtitle="Above national average (94.6%)"
          trend={{ value: '+1.1%', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Details Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact & Administrative Info */}
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
          <h2 className="text-base font-medium text-[#202124] border-b border-[#dadce0] pb-2">
            Institutional Information
          </h2>
          <div className="grid grid-cols-2 gap-y-3 text-xs">
            <div>
              <span className="text-[#5f6368] block">Principal / Head</span>
              <span className="font-medium text-[#202124]">{school.principalName}</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Official Email</span>
              <span className="font-medium text-[#202124]">{school.contactEmail}</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Contact Phone</span>
              <span className="font-medium text-[#202124]">{school.contactPhone}</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Institution Type</span>
              <span className="font-medium text-[#202124]">{school.type}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[#5f6368] block">Campus Address</span>
              <span className="font-medium text-[#202124]">{school.address}</span>
            </div>
          </div>
        </div>

        {/* Ministry of Education Zonal Hierarchy */}
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
          <h2 className="text-base font-medium text-[#202124] border-b border-[#dadce0] pb-2">
            Education Jurisdiction & Zone
          </h2>
          <div className="grid grid-cols-2 gap-y-3 text-xs">
            <div>
              <span className="text-[#5f6368] block">Province</span>
              <span className="font-medium text-[#202124]">{school.province} Province</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">District</span>
              <span className="font-medium text-[#202124]">{school.district} District</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Education Zone</span>
              <span className="font-medium text-[#202124]">{school.zone}</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Divisional Secretariat</span>
              <span className="font-medium text-[#202124]">{school.division}</span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Registered On</span>
              <span className="font-medium text-[#202124]">
                {new Date(school.createdAt).toLocaleDateString('en-GB')}
              </span>
            </div>
            <div>
              <span className="text-[#5f6368] block">Last Status Audit</span>
              <span className="font-medium text-[#202124]">
                {new Date(school.updatedAt).toLocaleDateString('en-GB')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showStatusModal}
        title={`Confirm School Status Change to ${pendingStatus}`}
        description={`Are you sure you want to change the operational status of ${school.name} to "${pendingStatus}"? ${
          pendingStatus === 'Suspended'
            ? 'This will immediately lock school staff login and alert the regional education office.'
            : 'This will restore full portal privileges and enable student notifications.'
        }`}
        confirmLabel={`Yes, Set to ${pendingStatus}`}
        cancelLabel="Cancel"
        isDanger={pendingStatus === 'Suspended'}
        onConfirm={confirmStatusChange}
        onClose={() => setShowStatusModal(false)}
      />
    </div>
  );
}

