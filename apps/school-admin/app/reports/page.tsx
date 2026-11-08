'use client';

import React, { useState } from 'react';
import { StatCard } from '@student-care/shared-ui';

export default function SchoolReportsPage() {
  const [selectedTerm, setSelectedTerm] = useState('Term 1');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleExport = (reportName: string) => {
    setToastMessage(`${reportName} generated and exported successfully.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#cac4d0]/60">
        <div>
          <h1 className="text-2xl font-bold text-[#1d1b20]">Reports & Analytics</h1>
          <p className="text-sm text-[#49454f]">
            Consolidated attendance audits, term marks summary, and Ministry of Education compliance exports.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('Term 1 National Attendance Report')}
            className="px-4 py-2 bg-[#6750a4] text-white text-xs font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
          >
            Export National Report (CSV)
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Term 1 Attendance Rate"
          value="95.4%"
          subtitle="Target: > 92.0% met"
          trend={{ value: '+1.2% YoY', isPositive: true }}
        />
        <StatCard
          title="Distinction Rate (A & B)"
          value="74.2%"
          subtitle="312 of 420 Grade 4 students"
          trend={{ value: 'Above zonal average', isPositive: true }}
        />
        <StatCard
          title="Guardian App Linkage"
          value="98.5%"
          subtitle="3,398 registered accounts"
          trend={{ value: '+120 new parents', isPositive: true }}
        />
      </div>

      {/* Reports Available for Download */}
      <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
          Standard Institutional Export Reports
        </h2>

        <div className="divide-y divide-[#cac4d0]/40 text-xs">
          {[
            {
              title: 'Monthly Roll Call Register (February 2026)',
              desc: 'Official day-by-day attendance log across all 78 class streams, including excused medical leaves.',
              type: 'PDF / CSV',
            },
            {
              title: 'Term 1 Academic Performance Summary',
              desc: 'Detailed subject marks breakdown, class averages, grade distributions, and student rank orders.',
              type: 'Excel (.xlsx)',
            },
            {
              title: 'Chronic Absence & Caregiver Follow-Up Audit',
              desc: 'List of students with attendance below 80% with logged SMS notifications and parent meeting records.',
              type: 'PDF Format',
            },
            {
              title: 'MoE Western Province Annual Compliance Census',
              desc: 'Verified institutional numbers, teacher-student ratios, and zonal demographic allocations.',
              type: 'Government Data Export',
            },
          ].map((rep) => (
            <div key={rep.title} className="py-3.5 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="font-bold text-sm text-[#1d1b20] block">{rep.title}</span>
                <p className="text-[#49454f]">{rep.desc}</p>
                <span className="text-[11px] font-mono text-[#79747e] bg-[#f7f2fa] px-2 py-0.5 rounded border border-[#cac4d0]/50 inline-block mt-1">
                  {rep.type}
                </span>
              </div>
              <button
                onClick={() => handleExport(rep.title)}
                className="px-3.5 py-1.5 bg-[#f3edf7] text-[#6750a4] hover:bg-[#eaddff] text-xs font-semibold rounded-lg transition-colors flex-shrink-0"
              >
                Download ↓
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

