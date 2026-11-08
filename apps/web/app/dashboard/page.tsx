import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';

export default function DashboardPage() {
  return (
    <div className="flex flex-1">
      <Sidebar />
      <div className="flex-1 p-8 space-y-6 max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">School Caregiver &amp; Student Overview</h1>
            <p className="text-sm text-slate-500 mt-1">Oakridge Demonstration Academy &bull; Academic Year 2026-2027</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">System Status:</span>
            <StatusBadge status="online" label="Operational" />
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Enrolled Students</div>
            <div className="text-2xl font-bold text-slate-900 mt-2">482</div>
            <div className="text-xs text-emerald-600 mt-1">98.4% attendance today</div>
          </Card>
          <Card>
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Caregivers</div>
            <div className="text-2xl font-bold text-slate-900 mt-2">614</div>
            <div className="text-xs text-slate-500 mt-1">Verified contact profiles</div>
          </Card>
          <Card>
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Nurse Room Visits</div>
            <div className="text-2xl font-bold text-slate-900 mt-2">3</div>
            <div className="text-xs text-amber-600 mt-1">1 follow-up pending</div>
          </Card>
          <Card>
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Care Alerts</div>
            <div className="text-2xl font-bold text-slate-900 mt-2">0</div>
            <div className="text-xs text-emerald-600 mt-1">All clear across grades</div>
          </Card>
        </div>

        {/* Dashboard Placeholder Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Recent Care Log Entries" subtitle="Live updates recorded by authorized staff">
            <div className="space-y-3">
              <div className="flex items-start justify-between p-3 rounded-lg bg-surface-50 border border-surface-200">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Allergy Medication Logged</p>
                  <p className="text-xs text-slate-500">Student: Liam Chen (Grade 4B)</p>
                </div>
                <span className="text-xs text-slate-400">10:15 AM</span>
              </div>
              <div className="flex items-start justify-between p-3 rounded-lg bg-surface-50 border border-surface-200">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Excused Absence Recorded</p>
                  <p className="text-xs text-slate-500">Student: Maya Patel (Grade 2A)</p>
                </div>
                <span className="text-xs text-slate-400">08:45 AM</span>
              </div>
            </div>
          </Card>

          <Card title="Figma UI Integration Target" subtitle="Slots for UI components from design system">
            <div className="rounded-lg border-2 border-dashed border-slate-200 p-8 text-center text-slate-400">
              <p className="text-sm font-medium text-slate-600">Design Slot Placeholder</p>
              <p className="text-xs text-slate-400 mt-1">
                Ready for Figma auto-layout components, charts, and interactive data grids.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

