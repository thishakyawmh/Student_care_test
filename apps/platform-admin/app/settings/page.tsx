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
  const [pushGateway, setPushGateway] = useState('Google Firebase Cloud Messaging (FCM)');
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
    setToastMessage('System configurations and Push Notification Service saved.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="pb-3 border-b border-[#dadce0]">
        <h1 className="text-2xl font-normal text-[#202124]">System Settings & Profile</h1>
        <p className="text-sm text-[#5f6368]">
          Manage your platform administrator profile, access credentials, and national gateway preferences.
        </p>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8]">✕</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-[#dadce0] gap-4 overflow-x-auto">
        {(
          [
            { key: 'profile', label: 'Admin Profile' },
            { key: 'security', label: 'Security & Password' },
            { key: 'gateway', label: 'National Gateways & Policy' },
            { key: 'audit', label: 'System Audit Log' },
          ] as const
        ).map((tab) => (
          <button
            type="button"
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 -mb-[2px] ${
              activeTab === tab.key
                ? 'border-[#1a73e8] text-[#1a73e8]'
                : 'border-transparent text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Profile */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
          <h2 className="text-base font-medium text-[#202124] pb-2 border-b border-[#dadce0]">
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
                className="px-6 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: Security */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
          <h2 className="text-base font-medium text-[#202124] pb-2 border-b border-[#dadce0]">
            Change Administrator Password
          </h2>
          {passwordError && (
            <p className="text-xs text-[#c5221f] bg-[#fce8e6] p-2.5 rounded-xl border border-[#fce8e6]">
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
                className="px-6 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 3: Gateways & Policies */}
      {activeTab === 'gateway' && (
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-6">
          <div className="space-y-4">
            <h2 className="text-base font-medium text-[#202124] pb-2 border-b border-[#dadce0]">
              National Communications & Push Notifications
            </h2>

            <div className="space-y-2">
              <label className="text-xs font-medium text-[#5f6368]">Active Push Notification Gateway</label>
              <select
                value={pushGateway}
                onChange={(e) => setPushGateway(e.target.value)}
                className="w-full max-w-md px-3.5 py-2.5 rounded-lg bg-white border border-[#dadce0] text-sm text-[#202124] focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20"
              >
                <option value="Google Firebase Cloud Messaging (FCM)">Google Firebase Cloud Messaging (FCM High-Priority)</option>
                <option value="Apple Push Notification Service (APNs)">Apple Push Notification Service (APNs Production)</option>
                <option value="SLT-MOBITEL Unified Gov Push Gateway">SLT-MOBITEL Unified Gov Push Notification Gateway</option>
              </select>
              <p className="text-[11px] text-[#5f6368]">
                Primary gateway used to deliver instant push notifications and security alerts to connected parental accounts.
              </p>
            </div>

            <div className="pt-4 border-t border-[#f1f3f4] space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoVerifyGovNIC}
                  onChange={(e) => setAutoVerifyGovNIC(e.target.checked)}
                  className="rounded border-[#dadce0] text-[#1a73e8] focus:ring-[#1a73e8]"
                />
                <div className="text-xs">
                  <span className="font-medium text-[#202124] block">Automated NIC Check</span>
                  <span className="text-[#5f6368]">
                    Validate Sri Lankan 10-digit (Old) and 12-digit (New) NIC formats before generating parent accounts.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={maintenanceMode}
                  onChange={(e) => setMaintenanceMode(e.target.checked)}
                  className="rounded border-[#dadce0] text-[#c5221f] focus:ring-[#c5221f]"
                />
                <div className="text-xs">
                  <span className="font-medium text-[#c5221f] block">Platform Maintenance Mode</span>
                  <span className="text-[#5f6368]">
                    Temporarily restrict school administrator log ins during scheduled database synchronization.
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleGatewaySave}
              className="px-6 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
            >
              Save Configuration
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: System Audit Log */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-2xl border border-[#dadce0] p-6 shadow-none space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#dadce0]">
            <h2 className="text-base font-medium text-[#202124]">Audit Trail</h2>
            <span className="text-xs font-mono text-[#5f6368]">Immutable Audit Log (Last 30 Days)</span>
          </div>

          <div className="divide-y divide-[#f1f3f4] text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-medium text-[#202124]">Kasun Perera</span> updated school profile for Ananda College.
              </div>
              <span className="text-[#5f6368] font-mono">2026-02-11 14:22:08</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-medium text-[#202124]">Dr. Priyantha Jayasuriya</span> approved registration for Maliyadeva College.
              </div>
              <span className="text-[#5f6368] font-mono">2026-02-10 11:05:40</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-medium text-[#202124]">Dilini Wickramasinghe</span> exported national attendance metrics.
              </div>
              <span className="text-[#5f6368] font-mono">2026-02-09 16:48:12</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-medium text-[#202124]">Push Notification Service</span> dispatched 4,210 morning attendance push alerts to connected parent accounts.
              </div>
              <span className="text-[#5f6368] font-mono">2026-02-09 08:30:00</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

