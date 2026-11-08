'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { InputField } from '@student-care/shared-ui';

function AccountActivationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialToken = searchParams.get('token') || 'SC-INV-78492';

  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');
  const [isActivated, setIsActivated] = useState(false);

  // Demo invited identity
  const inviteeDetails = {
    name: 'Mr. Nimal Senanayake',
    email: 'n.senanayake@maliyadeva.edu.lk',
    role: 'School Administrator',
    schoolName: 'Maliyadeva College (Kurunegala)',
  };

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!acceptedTerms) {
      setError('Please accept the system security and student privacy policy.');
      return;
    }

    setError('');
    setIsActivated(true);
  };

  if (isActivated) {
    return (
      <div className="min-h-screen bg-[#fffbfe] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-[#cac4d0] p-8 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 bg-[#146c43]/10 text-[#146c43] rounded-full flex items-center justify-center mx-auto border border-[#146c43]/30">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#1d1b20]">Account Activated!</h1>
            <p className="text-xs text-[#49454f]">
              Your administrator credentials have been initialized for{' '}
              <span className="font-semibold text-[#1d1b20]">{inviteeDetails.schoolName}</span>.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="w-full py-2.5 bg-[#6750a4] hover:bg-[#533f85] text-white text-sm font-semibold rounded-lg flex items-center justify-center transition-colors shadow-xs"
            >
              Proceed to School Administration
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffbfe] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#cac4d0] p-8 shadow-sm space-y-6">
        {/* Brand header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-[#6750a4] flex items-center justify-center text-white font-bold text-lg shadow-sm">
            SC
          </div>
          <h1 className="text-xl font-bold text-[#1d1b20]">Activate Your Administrator Account</h1>
          <p className="text-xs text-[#49454f]">
            Complete invitation activation for the Student Care National Portal.
          </p>
        </div>

        {/* Invited details box */}
        <div className="bg-[#f7f2fa] p-4 rounded-xl border border-[#cac4d0]/80 space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-[#79747e]">Invitee:</span>
            <span className="font-semibold text-[#1d1b20]">{inviteeDetails.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#79747e]">Assigned Role:</span>
            <span className="font-semibold text-[#6750a4]">{inviteeDetails.role}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#79747e]">Institution:</span>
            <span className="font-semibold text-[#1d1b20]">{inviteeDetails.schoolName}</span>
          </div>
        </div>

        {error && (
          <p className="text-xs text-[#b3261e] bg-[#f9dedc]/40 p-2.5 rounded-lg border border-[#f9dedc]">
            {error}
          </p>
        )}

        {/* Password Form */}
        <form onSubmit={handleActivate} className="space-y-4">
          <InputField
            label="Create New Password *"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
          />

          <InputField
            label="Confirm Password *"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
          />

          <label className="flex items-start gap-2.5 text-xs text-[#49454f] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 rounded border-[#cac4d0] text-[#6750a4] focus:ring-[#6750a4]"
            />
            <span>
              I agree to abide by the Ministry of Education Sri Lanka data governance and student privacy regulations.
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#6750a4] hover:bg-[#533f85] text-white text-sm font-semibold rounded-lg transition-colors shadow-xs"
          >
            Activate Account & Log In
          </button>
        </form>
      </div>

      <p className="mt-6 text-xs text-[#79747e] text-center">
        Student Care • Ministry of Education Sri Lanka
      </p>
    </div>
  );
}

export default function AccountActivationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-xs text-[#49454f]">Loading activation...</div>}>
      <AccountActivationContent />
    </Suspense>
  );
}
