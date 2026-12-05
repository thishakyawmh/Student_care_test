'use client';

import React, { useState } from 'react';
import { DataTable, Column, InputField } from '@student-care/shared-ui';
import { mockSchoolNotices, SchoolNoticeItem } from '@/lib/mock-data/school-data';

export default function SchoolNoticesPage() {
  const [notices, setNotices] = useState<SchoolNoticeItem[]>(mockSchoolNotices);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New circular form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [audience, setAudience] = useState<'ALL' | 'PRIMARY' | 'SECONDARY' | 'STAFF'>('ALL');
  const [priority, setPriority] = useState<'NORMAL' | 'URGENT' | 'EMERGENCY'>('NORMAL');

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const recipientCount = audience === 'ALL' ? 3450 : audience === 'PRIMARY' ? 1420 : 1800;

    const newNotice: SchoolNoticeItem = {
      id: `not-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      targetAudience: audience,
      priority: priority,
      publishedAt: 'Just now',
      authorName: 'Mr. Lal Dissanayake (Principal)',
      sentNotificationCount: recipientCount,
    };

    setNotices([newNotice, ...notices]);
    setShowComposeModal(false);
    setTitle('');
    setContent('');
    setToastMessage(`Circular broadcasted. ${recipientCount} parent mobile notifications delivered.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const columns: Column<SchoolNoticeItem>[] = [
    {
      key: 'title',
      header: 'Notice Title & Details',
      render: (n) => (
        <div className="flex flex-col max-w-md">
          <span className="font-medium text-sm text-[#202124]">{n.title}</span>
          <p className="text-xs text-[#5f6368] line-clamp-2 mt-0.5">{n.content}</p>
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      align: 'center',
      render: (n) => {
        if (n.priority === 'EMERGENCY') {
          return (
            <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#fce8e6] text-[#c5221f]">
              Emergency
            </span>
          );
        }
        if (n.priority === 'URGENT') {
          return (
            <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#fef7e0] text-[#b06000]">
              Urgent
            </span>
          );
        }
        return (
          <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#f1f3f4] text-[#5f6368]">
            Normal
          </span>
        );
      },
    },
    {
      key: 'targetAudience',
      header: 'Target Audience',
      render: (n) => (
        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
          {n.targetAudience === 'ALL' ? 'Whole School' : n.targetAudience}
        </span>
      ),
    },
    {
      key: 'publishedAt',
      header: 'Published',
      align: 'right',
      render: (n) => (
        <div className="flex flex-col text-right text-xs">
          <span className="text-[#202124] font-medium">{n.publishedAt}</span>
          <span className="text-[#5f6368] text-[11px]">{n.sentNotificationCount} Connected Parents</span>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#dadce0]">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] tracking-tight">Notices & Circular Broadcast</h1>
        </div>

        <button
          onClick={() => setShowComposeModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
          <span>Compose New Circular</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3 bg-[#e8f0fe] text-[#1a73e8] text-xs font-medium rounded-2xl border border-[#d2e3fc] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#1a73e8] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Table */}
      <DataTable
        columns={columns}
        data={notices}
        keyExtractor={(item) => item.id}
        emptyMessage="No circulars have been published yet."
      />

      {/* Compose Modal */}
      {showComposeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowComposeModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-3xl border border-[#dadce0] w-full max-w-lg p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#dadce0]">
              <h2 className="text-base font-medium text-[#202124]">Compose School Circular</h2>
              <button
                onClick={() => setShowComposeModal(false)}
                className="text-[#5f6368] hover:text-[#202124]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-4">
              <InputField
                label="Circular Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Annual Sports Meet Schedule"
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#5f6368]">Target Audience</label>
                  <select
                    value={audience}
                    onChange={(e) =>
                      setAudience(e.target.value as 'ALL' | 'PRIMARY' | 'SECONDARY' | 'STAFF')
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#dadce0] rounded-lg text-[#202124] focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/20 focus:border-[#1a73e8]"
                  >
                    <option value="ALL">All School (Grades 1-13)</option>
                    <option value="PRIMARY">Primary Only (Grades 1-5)</option>
                    <option value="SECONDARY">Secondary Only (Grades 6-13)</option>
                    <option value="STAFF">Academic Staff Only</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#5f6368]">Alert Priority</label>
                  <select
                    value={priority}
                    onChange={(e) =>
                      setPriority(e.target.value as 'NORMAL' | 'URGENT' | 'EMERGENCY')
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#dadce0] rounded-lg text-[#202124] focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/20 focus:border-[#1a73e8]"
                  >
                    <option value="NORMAL">Normal Notice</option>
                    <option value="URGENT">Urgent Notice</option>
                    <option value="EMERGENCY">Emergency Advisory</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#5f6368]">Circular Content *</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type the announcement to be published..."
                  className="w-full p-3 text-xs bg-white border border-[#dadce0] rounded-lg text-[#202124] focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/20 focus:border-[#1a73e8]"
                />
              </div>

              <div className="pt-4 border-t border-[#dadce0] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowComposeModal(false)}
                  className="px-4 py-2 border border-[#dadce0] text-[#5f6368] hover:text-[#202124] text-xs font-medium rounded-full hover:bg-[#f1f3f4] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1a73e8] text-white text-xs font-medium rounded-full hover:bg-[#1557b0] transition-colors shadow-none"
                >
                  Broadcast Circular
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

