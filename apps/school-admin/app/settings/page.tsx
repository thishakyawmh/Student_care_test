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
  const [autoSmsEnabled, setAutoSmsEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('School operational configuration updated successfully.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="pb-2 border-b border-[#cac4d0]/60">
        <h1 className="text-2xl font-bold text-[#1d1b20]">School Configuration & Timetable</h1>
        <p className="text-sm text-[#49454f]">
          Manage institutional details, morning roll call cutoff times, and automated guardian SMS rules.
        </p>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSave} className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-6">
        <div className="space-y-4">
          <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
            Institution Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="School Name"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
            />
            <InputField
              label="School Code (MoE)"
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

        <div className="space-y-4 pt-4 border-t border-[#cac4d0]/50">
          <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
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
              checked={autoSmsEnabled}
              onChange={(e) => setAutoSmsEnabled(e.target.checked)}
              className="mt-0.5 rounded border-[#cac4d0] text-[#6750a4] focus:ring-[#6750a4]"
            />
            <div className="text-xs">
              <span className="font-semibold text-[#1d1b20] block">Automated Unexcused Absence SMS</span>
              <span className="text-[#49454f]">
                Immediately dispatch SMS alert to primary guardian when a student is recorded absent during morning roll call.
              </span>
            </div>
          </label>
        </div>

        <div className="pt-4 border-t border-[#cac4d0]/50 flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

