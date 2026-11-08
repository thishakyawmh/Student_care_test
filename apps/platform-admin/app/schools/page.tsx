'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { DataTable, Column, StatusChip } from '@student-care/shared-ui';
import { mockSchools } from '@/lib/mock-data/platform-data';
import { School } from '@student-care/shared-types';

function SchoolsDirectoryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [selectedStatus, setSelectedStatus] = useState<string>(initialFilter);
  const [selectedProvince, setSelectedProvince] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter logic
  const filteredSchools = useMemo(() => {
    return mockSchools.filter((school) => {
      const matchesSearch =
        search === '' ||
        school.name.toLowerCase().includes(search.toLowerCase()) ||
        school.code.toLowerCase().includes(search.toLowerCase()) ||
        school.district.toLowerCase().includes(search.toLowerCase()) ||
        school.principalName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        selectedStatus === 'All' ||
        school.status === selectedStatus ||
        (selectedStatus === 'Public' && school.type === 'Public') ||
        (selectedStatus === 'Private' && school.type === 'Private');

      const matchesProvince =
        selectedProvince === 'All' || school.province === selectedProvince;

      return matchesSearch && matchesStatus && matchesProvince;
    });
  }, [search, selectedStatus, selectedProvince]);

  const totalPages = Math.ceil(filteredSchools.length / itemsPerPage) || 1;
  const paginatedSchools = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredSchools.slice(start, start + itemsPerPage);
  }, [filteredSchools, currentPage]);

  const columns: Column<School>[] = [
    {
      key: 'name',
      header: 'School & Code',
      render: (school) => (
        <div className="flex flex-col">
          <Link
            href={`/schools/${school.id}`}
            className="font-semibold text-[#1d1b20] hover:text-[#6750a4] transition-colors"
          >
            {school.name}
          </Link>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[11px] font-mono text-[#79747e]">{school.code}</span>
            <span className="text-[10px] text-[#49454f] bg-[#f7f2fa] px-1.5 py-0.2 rounded border border-[#cac4d0]/50">
              {school.category}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'province',
      header: 'Province & District',
      render: (school) => (
        <div className="flex flex-col text-xs">
          <span className="font-medium text-[#1d1b20]">{school.province} Province</span>
          <span className="text-[#49454f]">{school.district} District</span>
        </div>
      ),
    },
    {
      key: 'principalName',
      header: 'Principal / Head',
      render: (school) => (
        <div className="flex flex-col text-xs">
          <span className="text-[#1d1b20] font-medium">{school.principalName}</span>
          <span className="text-[#79747e] text-[11px]">{school.contactPhone}</span>
        </div>
      ),
    },
    {
      key: 'totalStudents',
      header: 'Students',
      align: 'right',
      render: (school) => (
        <span className="font-semibold text-xs text-[#1d1b20]">
          {school.totalStudents.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (school) => <StatusChip status={school.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (school) => (
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/schools/${school.id}`}
            className="px-2.5 py-1 text-xs font-semibold text-[#6750a4] bg-[#f3edf7] hover:bg-[#eaddff] rounded-lg transition-colors"
          >
            View Details
          </Link>
        </div>
      ),
    },
  ];

  const statusOptions = ['All', 'Active', 'Pending', 'Suspended', 'Public', 'Private'];
  const provinceOptions = [
    'All',
    'Western',
    'Central',
    'Southern',
    'Northern',
    'Eastern',
    'North Western',
    'North Central',
    'Uva',
    'Sabaragamuwa',
  ];

  return (
    <div className="space-y-6">
      {/* Title & Register Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Schools Directory</h1>
          <p className="text-sm text-[#49454f]">
            Manage national and provincial registered schools, review accreditation, and view profiles.
          </p>
        </div>
        <Link
          href="/schools/register"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Register New School</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#cac4d0] space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search box */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search school name, code, district, or principal..."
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

          {/* Province Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <label className="text-xs font-semibold text-[#49454f] whitespace-nowrap">Province:</label>
            <select
              value={selectedProvince}
              onChange={(e) => {
                setSelectedProvince(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-1.5 text-xs bg-[#f7f2fa] border border-[#cac4d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6750a4] font-medium"
            >
              {provinceOptions.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status / Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#cac4d0]/40">
          <span className="text-xs font-semibold text-[#49454f] mr-1">Filter by:</span>
          {statusOptions.map((st) => (
            <button
              key={st}
              onClick={() => {
                setSelectedStatus(st);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                selectedStatus === st
                  ? 'bg-[#6750a4] text-white shadow-xs'
                  : 'bg-[#f3edf7] text-[#49454f] hover:bg-[#eaddff] hover:text-[#21005d]'
              }`}
            >
              {st}
            </button>
          ))}
          <span className="ml-auto text-xs text-[#79747e]">
            Showing {filteredSchools.length} of {mockSchools.length} schools
          </span>
        </div>
      </div>

      {/* Schools Table */}
      <DataTable
        columns={columns}
        data={paginatedSchools}
        keyExtractor={(item) => item.id}
        emptyMessage="No schools match the specified search and filter criteria."
        pagination={{
          currentPage,
          totalPages,
          totalItems: filteredSchools.length,
          itemsPerPage,
          onPageChange: (p) => setCurrentPage(p),
        }}
      />
    </div>
  );
}

export default function SchoolsDirectoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-[#49454f]">Loading schools...</div>}>
      <SchoolsDirectoryContent />
    </Suspense>
  );
}
