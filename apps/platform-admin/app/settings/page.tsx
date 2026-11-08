'use client';

import React, { useState } from 'react';
import { InputField, Button } from '@student-care/shared-ui';

export default function PlatformSettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'gateway' | 'audit'>('profile');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile state
  const [name, setName] = useState('Kasun Perera');
  const [email, setEmail] = useState('k.perera@studentcare.lk');
  const [phone, setPhone] = useState('+94 71 889 1234');
  const [designation, setDesignation] = useState('Senior Platform Operations Lead');

  // Security state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Gateway state
  const [smsGateway, setSmsGateway] = useState('Dialog Axiata National Gateway');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [autoVerifyGovNIC, setAutoVerifyGovNIC] = useState(true);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('Profile details successfully updated.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setPasswordError('Current password is required.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }
    setPasswordError('');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setToastMessage('Password updated successfully.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleGatewaySave = () => {
    setToastMessage('System configurations and SMS Gateway saved.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="pb-2 border-b border-[#cac4d0]/60">
        <h1 className="text-2xl font-bold text-[#1d1b20]">System Settings & Profile</h1>
        <p className="text-sm text-[#49454f]">
          Manage your platform administrator profile, access credentials, and national gateway preferences.
        </p>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8def8] text-[#21005d] text-xs font-semibold rounded-xl border border-[#6750a4]/30 flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#6750a4]">✕</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-[#cac4d0] gap-4">
        {[
          { key: 'profile', label: 'Admin Profile' },
          { key: 'security', label: 'Security & Password' },
          { key: 'gateway', label: 'National Gateways & Policy' },
          { key: 'audit', label: 'System Audit Log' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`pb-3 text-sm font-semibold transition-colors border-b-2 -mb-[2px] ${
              activeTab === tab.key
                ? 'border-[#6750a4] text-[#6750a4]'
                : 'border-transparent text-[#49454f] hover:text-[#1d1b20]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Profile */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
            Personal Information
          </h2>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <InputField
                label="Email Address"
                value={email}
                disabled
                helperText="Official login ID cannot be changed"
              />
              <InputField
                label="Official Contact Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <InputField
                label="Designation / Title"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: Security */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
            Change Administrator Password
          </h2>
          {passwordError && (
            <p className="text-xs text-[#b3261e] bg-[#f9dedc]/50 p-2.5 rounded-lg border border-[#f9dedc]">
              {passwordError}
            </p>
          )}
          <form onSubmit={handlePasswordSave} className="space-y-4 max-w-md">
            <InputField
              label="Current Password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••••••"
            />
            <InputField
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Min 8 characters with numbers & symbols"
            />
            <InputField
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••••••"
            />
            <div className="pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 3: Gateways & Policies */}
      {activeTab === 'gateway' && (
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-6">
          <div className="space-y-4">
            <h2 className="text-base font-bold text-[#1d1b20] pb-2 border-b border-[#cac4d0]/50">
              National Communications & Verification
            </h2>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#49454f]">Active SMS Provider</label>
              <select
                value={smsGateway}
                onChange={(e) => setSmsGateway(e.target.value)}
                className="w-full max-w-md px-3.5 py-2 rounded-lg bg-[#f7f2fa] border border-[#cac4d0] text-sm text-[#1d1b20] focus:ring-2 focus:ring-[#6750a4]"
              >
                <option value="Dialog Axiata National Gateway">Dialog Axiata National Gateway (Bulk SMS API)</option>
                <option value="Mobitel National Enterprise SMS">Mobitel Enterprise SMS Gateway</option>
                <option value="SLT-MOBITEL Unified Gov SMS">SLT-MOBITEL Unified Gov SMS Gateway</option>
              </select>
              <p className="text-[11px] text-[#79747e]">
                Primary gateway used to send parent OTP tokens and emergency school broadcast SMS.
              </p>
            </div>

            <div className="pt-4 border-t border-[#cac4d0]/40 space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoVerifyGovNIC}
                  onChange={(e) => setAutoVerifyGovNIC(e.target.checked)}
                  className="rounded border-[#cac4d0] text-[#6750a4] focus:ring-[#6750a4]"
                />
                <div className="text-xs">
                  <span className="font-semibold text-[#1d1b20] block">Automated NIC Check</span>
                  <span className="text-[#49454f]">
                    Validate Sri Lankan 10-digit (Old) and 12-digit (New) NIC formats before generating parent accounts.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={maintenanceMode}
                  onChange={(e) => setMaintenanceMode(e.target.checked)}
                  className="rounded border-[#cac4d0] text-[#b3261e] focus:ring-[#b3261e]"
                />
                <div className="text-xs">
                  <span className="font-semibold text-[#b3261e] block">Platform Maintenance Mode</span>
                  <span className="text-[#49454f]">
                    Temporarily restrict school administrator log ins during scheduled database synchronization.
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleGatewaySave}
              className="px-5 py-2 bg-[#6750a4] text-white text-sm font-semibold rounded-lg hover:bg-[#533f85] transition-colors shadow-xs"
            >
              Save Configuration
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: System Audit Log */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-xl border border-[#cac4d0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#cac4d0]/50">
            <h2 className="text-base font-bold text-[#1d1b20]">Audit Trail</h2>
            <span className="text-xs font-mono text-[#79747e]">Immutable MoE Log (Last 30 Days)</span>
          </div>

          <div className="divide-y divide-[#cac4d0]/40 text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-[#1d1b20]">Kasun Perera</span> updated school profile for Ananda College.
              </div>
              <span className="text-[#79747e] font-mono">2026-02-11 14:22:08</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-[#1d1b20]">Dr. Priyantha Jayasuriya</span> approved registration for Maliyadeva College.
              </div>
              <span className="text-[#79747e] font-mono">2026-02-10 11:05:40</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-[#1d1b20]">Dilini Wickramasinghe</span> exported national attendance metrics.
              </div>
              <span className="text-[#79747e] font-mono">2026-02-09 16:48:12</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-[#1d1b20]">System Gateway</span> sent 4,210 morning attendance notification SMS.
              </div>
              <span className="text-[#79747e] font-mono">2026-02-09 08:30:00</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

