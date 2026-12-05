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
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#dadce0] p-8 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 bg-[#e6f4ea] text-[#137333] rounded-full flex items-center justify-center mx-auto border border-[#ceead6]">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#202124]">Account Activated!</h1>
            <p className="text-xs text-[#5f6368]">
              Your administrator credentials have been initialized for{' '}
              <span className="font-semibold text-[#202124]">{inviteeDetails.schoolName}</span>.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="w-full py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold rounded-full flex items-center justify-center transition-colors shadow-sm"
            >
              Proceed to Platform Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#dadce0] p-8 shadow-sm space-y-6">
        {/* Brand header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-[#1a73e8] flex items-center justify-center text-white font-bold text-lg shadow-sm">
            SC
          </div>
          <h1 className="text-xl font-bold text-[#202124]">Activate Your Administrator Account</h1>
          <p className="text-xs text-[#5f6368]">
            Complete invitation activation for the Student Care National Portal.
          </p>
        </div>

        {/* Invited details box */}
        <div className="bg-[#f8f9fa] p-4 rounded-2xl border border-[#dadce0] space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-[#5f6368]">Invitee:</span>
            <span className="font-semibold text-[#202124]">{inviteeDetails.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5f6368]">Assigned Role:</span>
            <span className="font-semibold text-[#1a73e8]">{inviteeDetails.role}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5f6368]">Institution:</span>
            <span className="font-semibold text-[#202124]">{inviteeDetails.schoolName}</span>
          </div>
        </div>

        {error && (
          <p className="text-xs text-[#c5221f] bg-[#fce8e6] p-2.5 rounded-xl border border-[#fad2cf]">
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

          <label className="flex items-start gap-2.5 text-xs text-[#5f6368] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 rounded border-[#dadce0] text-[#1a73e8] focus:ring-[#1a73e8]"
            />
            <span>
              I agree to abide by the Ministry of Education Sri Lanka data governance and student privacy regulations.
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold rounded-full transition-colors shadow-sm"
          >
            Activate Account & Log In
          </button>
        </form>
      </div>

      <p className="mt-6 text-xs text-[#5f6368] text-center">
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
