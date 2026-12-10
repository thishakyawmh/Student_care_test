'use client';

import React, { useState } from 'react';
import { InputField } from '@student-care/shared-ui';

export default function SchoolSettingsPage() {
  const [schoolName, setSchoolName] = useState('Ananda College');
  const [schoolCode, setSchoolCode] = useState('COL-ANANDA-01');
  const [principalName, setPrincipalName] = useState('Mr. Lal Dissanayake');
  const [email, setEmail] = useState('info@anandacollege.edu.lk');
  const [phone, setPhone] = useState('+94 11 269 5503');
  const [rollCallCutoff, setRollCallCutoff] = useState('08:45');
  const [autoPushEnabled, setAutoPushEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('School operational configuration updated successfully.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">School Configuration & Timetable</h1>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl border border-[#c2d7fa] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#0b57d0] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#e2e7ee] p-6 shadow-none space-y-6">
        <div className="space-y-4">
          <h2 className="text-base font-medium text-[#1f1f1f] pb-3 border-b border-[#e2e7ee]">
            Institution Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="School Name"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
            />
            <InputField
              label="School Code"
              value={schoolCode}
              disabled
              helperText="Managed by Platform Administrator"
            />
            <InputField
              label="Principal / Head of School"
              value={principalName}
              onChange={(e) => setPrincipalName(e.target.value)}
            />
            <InputField
              label="Official Contact Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Office Telephone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#e2e7ee]">
          <h2 className="text-base font-medium text-[#1f1f1f] pb-3 border-b border-[#e2e7ee]">
            Roll Call & Notification Rules
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Daily Roll Call Submission Deadline (24h)"
              type="time"
              value={rollCallCutoff}
              onChange={(e) => setRollCallCutoff(e.target.value)}
              helperText="Teachers receive reminders after this time"
            />
          </div>

          <label className="flex items-start gap-3 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={autoPushEnabled}
              onChange={(e) => setAutoPushEnabled(e.target.checked)}
              className="mt-0.5 rounded border-[#e2e7ee] text-[#0b57d0] focus:ring-[#0b57d0]"
            />
            <div className="text-xs">
              <span className="font-medium text-[#1f1f1f] block">Automated Unexcused Absence Push Alert</span>
              <span className="text-[#444746]">
                Immediately dispatch push notification to connected parental accounts when a student is recorded absent during morning roll call.
              </span>
            </div>
          </label>
        </div>

        <div className="pt-4 border-t border-[#e2e7ee] flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-none"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

