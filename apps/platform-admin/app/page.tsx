'use client';

import React from 'react';
import Link from 'next/link';
import { StatCard, AlertBanner, StatusChip } from '@student-care/shared-ui';
import {
  mockKPIs,
  mockProvinces,
  mockAlerts,
  mockRecentActivities,
  mockSchools,
} from '@/lib/mock-data/platform-data';

export default function PlatformDashboardPage() {
  const pendingSchools = mockSchools.filter((s) => s.status === 'Pending');

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Platform Overview</h1>
          <p className="text-sm text-[#49454f]">
            National Student Care operational metrics across Sri Lankan provincial education authorities.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/schools/register"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Register School</span>
          </Link>
          <Link
            href="/users"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#cac4d0] text-[#1d1b20] text-sm font-semibold rounded-lg hover:bg-[#f3edf7] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            <span>Invite Admin</span>
          </Link>
        </div>
      </div>

      {/* Alert Banners */}
      <div className="space-y-3">
        {mockAlerts.map((alert) => (
          <AlertBanner
            key={alert.id}
            severity={alert.severity}
            title={alert.title}
            description={alert.description}
            actionLabel={alert.actionLabel}
            actionHref={alert.actionHref}
          />
        ))}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Schools"
          value={mockKPIs.totalSchools}
          subtitle={`${mockKPIs.activeSchools} active, ${mockKPIs.pendingSchools} pending`}
          trend={{ value: '+3 this month', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
        <StatCard
          title="Enrolled Students"
          value={mockKPIs.totalStudents.toLocaleString()}
          subtitle={`${mockKPIs.activeStudents.toLocaleString()} currently active`}
          trend={{ value: '+4.2% YoY', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          }
        />
        <StatCard
          title="Parent Accounts"
          value={mockKPIs.totalParents.toLocaleString()}
          subtitle={`${mockKPIs.linkedParentsPercentage}% linked to students`}
          trend={{ value: '+850 this week', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
        <StatCard
          title="Avg Daily Attendance"
          value={`${mockKPIs.averageAttendanceToday}%`}
          subtitle="Target threshold: > 92.0%"
          trend={{ value: '+0.8% vs last week', isPositive: true }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Main Section: Province Distribution & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Province Distribution Column */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-[#1d1b20]">Provincial Distribution</h2>
                <p className="text-xs text-[#49454f]">
                  Student population and participating school count across all 9 provinces.
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-[#f3edf7] text-[#6750a4] rounded-full">
                9 Provinces Active
              </span>
            </div>

            <div className="space-y-3.5">
              {mockProvinces.map((prov) => (
                <div key={prov.province} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1d1b20]">{prov.province} Province</span>
                    <span className="text-[#49454f]">
                      {prov.schoolCount} schools • {prov.studentCount.toLocaleString()} students ({prov.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-[#f3edf7] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#6750a4] h-full rounded-full transition-all duration-500"
                      style={{ width: `${prov.percentage * 3}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#cac4d0]/50 flex items-center justify-between text-xs text-[#49454f]">
            <span>Data source: Ministry of Education Sri Lanka Annual Sync</span>
            <Link href="/schools" className="text-[#6750a4] font-semibold hover:underline">
              View all schools by province →
            </Link>
          </div>
        </div>

        {/* Recent Platform Activity */}
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1d1b20]">Audit & Activity</h2>
              <Link href="/settings" className="text-xs text-[#6750a4] font-semibold hover:underline">
                View Log
              </Link>
            </div>

            <div className="divide-y divide-[#cac4d0]/40">
              {mockRecentActivities.map((act) => (
                <div key={act.id} className="py-3 first:pt-0 last:pb-0 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-[#1d1b20]">{act.actorName}</span>
                    <span className="text-[#79747e]">{act.timestamp}</span>
                  </div>
                  <p className="text-[#49454f] mb-1">{act.description}</p>
                  <span className="inline-block px-2 py-0.5 bg-[#f7f2fa] text-[#49454f] rounded text-[10px] font-mono border border-[#cac4d0]/50">
                    {act.target}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#cac4d0]/50">
            <Link
              href="/schools?filter=Pending"
              className="w-full py-2 bg-[#f3edf7] text-[#6750a4] hover:bg-[#eaddff] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Review {pendingSchools.length} Pending School Applications</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
