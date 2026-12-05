'use client';

import React, { useState } from 'react';
import { StatCard } from '@student-care/shared-ui';

export default function SchoolReportsPage() {
  const [selectedTerm, setSelectedTerm] = useState('Term 1');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleExport = (reportName: string) => {
    const csvRows = [
      ['Metric', 'Value', 'Term', 'Notes'],
      ['Attendance Rate', '95.4%', selectedTerm, 'Target: > 92.0% met'],
      ['Distinction Rate (A & B)', '74.2%', selectedTerm, '312 of 420 Grade 4 students'],
      ['Guardian App Linkage', '98.5%', selectedTerm, '3,398 registered accounts'],
    ];
    const csv = csvRows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${reportName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setToastMessage(`${reportName} generated and downloaded as CSV.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#dadce0]">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] tracking-tight">Reports and Analytics</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('Term 1 National Attendance Report')}
            className="px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
          >
            Export National Report (CSV)
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8] hover:opacity-75">✕</button>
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
      <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
        <h2 className="text-base font-medium text-[#202124] pb-3 border-b border-[#dadce0]">
          Standard Institutional Export Reports
        </h2>

        <div className="divide-y divide-[#f1f3f4] text-xs">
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
              desc: 'List of students with attendance below 80% with logged parent push notifications and guardian meeting records.',
              type: 'PDF Format',
            },
            {
              title: 'MoE Western Province Annual Compliance Census',
              desc: 'Verified institutional numbers, teacher-student ratios, and zonal demographic allocations.',
              type: 'Government Data Export',
            },
          ].map((rep) => (
            <div key={rep.title} className="py-3.5 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-medium text-sm text-[#202124] block">{rep.title}</span>
                <p className="text-[#5f6368]">{rep.desc}</p>
                <span className="text-[11px] font-mono text-[#5f6368] bg-[#f1f3f4] px-2.5 py-0.5 rounded-full inline-block mt-1">
                  {rep.type}
                </span>
              </div>
              <button
                onClick={() => handleExport(rep.title)}
                className="px-4 py-1.5 bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] text-xs font-medium rounded-full transition-colors flex-shrink-0"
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

