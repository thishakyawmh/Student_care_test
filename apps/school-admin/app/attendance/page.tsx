'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { mockStudents } from '@/lib/mock-data/school-data';

export interface FingerprintScanRecord {
  id: string;
  studentId: string;
  rollNo: number;
  admissionNo: string;
  name: string;
  grade: string;
  section: string;
  status?: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  arrivalTime: string;
  arrivalNotified: boolean;
  departureTime: string | null;
  departureNotified: boolean;
  date: string;
  terminal: string;
}

const INITIAL_RECORDS: FingerprintScanRecord[] = [
  {
    id: 'scan-08',
    studentId: 'stu-08',
    rollNo: 22,
    admissionNo: 'AC-2018-7225',
    name: 'Sanjaya Alwis',
    grade: 'Grade 07',
    section: '07A',
    arrivalTime: '07:38 AM',
    arrivalNotified: true,
    departureTime: null,
    departureNotified: false,
    date: '2026-02-11',
    terminal: 'Gate 01 - Reader A',
  },
  {
    id: 'scan-07',
    studentId: 'stu-07',
    rollNo: 24,
    admissionNo: 'AC-2021-4912',
    name: 'Rashmika Wickramasinghe',
    grade: 'Grade 04',
    section: '04B',
    arrivalTime: '07:31 AM',
    arrivalNotified: true,
    departureTime: null,
    departureNotified: false,
    date: '2026-02-11',
    terminal: 'Gate 02 - Reader B',
  },
  {
    id: 'scan-06',
    studentId: 'stu-06',
    rollNo: 1,
    admissionNo: 'AC-2013-9041',
    name: 'Oshada Fernando',
    grade: 'Grade 12',
    section: '12 Science A',
    arrivalTime: '07:28 AM',
    arrivalNotified: true,
    departureTime: '01:45 PM',
    departureNotified: true,
    date: '2026-02-11',
    terminal: 'Senior Gate Terminal',
  },
  {
    id: 'scan-05',
    studentId: 'stu-05',
    rollNo: 18,
    admissionNo: 'AC-2015-1102',
    name: 'Nethmi Jayasundara',
    grade: 'Grade 10',
    section: '10C',
    arrivalTime: '07:22 AM',
    arrivalNotified: true,
    departureTime: '01:40 PM',
    departureNotified: true,
    date: '2026-02-11',
    terminal: 'Gate 01 - Reader B',
  },
  {
    id: 'scan-04',
    studentId: 'stu-04',
    rollNo: 3,
    admissionNo: 'AC-2018-7210',
    name: 'Kavindu Perera',
    grade: 'Grade 07',
    section: '07A',
    arrivalTime: '07:19 AM',
    arrivalNotified: true,
    departureTime: null,
    departureNotified: false,
    date: '2026-02-11',
    terminal: 'Gate 02 - Reader A',
  },
  {
    id: 'scan-03',
    studentId: 'stu-03',
    rollNo: 15,
    admissionNo: 'AC-2021-4905',
    name: 'Senuda Senanayake',
    grade: 'Grade 04',
    section: '04B',
    arrivalTime: '07:16 AM',
    arrivalNotified: true,
    departureTime: '01:38 PM',
    departureNotified: true,
    date: '2026-02-11',
    terminal: 'Gate 01 - Reader A',
  },
  {
    id: 'scan-02',
    studentId: 'stu-02',
    rollNo: 31,
    admissionNo: 'AC-2021-4888',
    name: 'Thilina Bandara',
    grade: 'Grade 04',
    section: '04B',
    arrivalTime: '07:15 AM',
    arrivalNotified: true,
    departureTime: null,
    departureNotified: false,
    date: '2026-02-11',
    terminal: 'Gate 01 - Reader A',
  },
  {
    id: 'scan-01',
    studentId: 'stu-01',
    rollNo: 12,
    admissionNo: 'AC-2021-4892',
    name: 'Liam Chen Silva',
    grade: 'Grade 04',
    section: '04B',
    arrivalTime: '07:12 AM',
    arrivalNotified: true,
    departureTime: '01:35 PM',
    departureNotified: true,
    date: '2026-02-11',
    terminal: 'Gate 01 - Reader A',
  },
];

export default function DailyAttendancePage() {
  const [selectedDate, setSelectedDate] = useState('2026-02-11');
  const [records, setRecords] = useState<FingerprintScanRecord[]>(INITIAL_RECORDS);
  const [search, setSearch] = useState('');
  const [selectedRecordForAdjustment, setSelectedRecordForAdjustment] = useState<FingerprintScanRecord | null>(null);
  const [adjustedStatus, setAdjustedStatus] = useState<'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED'>('PRESENT');
  const [adjustedArrivalTime, setAdjustedArrivalTime] = useState('');
  const [adjustedDepartureTime, setAdjustedDepartureTime] = useState('');
  const [adjustmentReason, setAdjustmentReason] = useState('Biometric Reader Sensor Lag');
  const [notifyParentOnAdjustment, setNotifyParentOnAdjustment] = useState(true);
  const [errorCount, setErrorCount] = useState(2);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter records by selected date and search text
  const dateRecords = records.filter((r) => r.date === selectedDate);
  const filteredRecords = dateRecords.filter((stu) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      stu.name.toLowerCase().includes(q) ||
      stu.admissionNo.toLowerCase().includes(q) ||
      String(stu.rollNo).includes(q) ||
      stu.section.toLowerCase().includes(q)
    );
  });

  const openAdjustmentModal = (rec: FingerprintScanRecord) => {
    setSelectedRecordForAdjustment(rec);
    setAdjustedStatus(rec.status || 'PRESENT');
    setAdjustedArrivalTime(rec.arrivalTime);
    setAdjustedDepartureTime(rec.departureTime || '');
    setAdjustmentReason('Biometric Reader Sensor Lag');
    setNotifyParentOnAdjustment(true);
  };

  const handleSaveAdjustment = () => {
    if (!selectedRecordForAdjustment) return;

    const newDepTime = adjustedDepartureTime.trim() ? adjustedDepartureTime.trim() : null;

    setRecords((prev) =>
      prev.map((r) =>
        r.id === selectedRecordForAdjustment.id
          ? {
            ...r,
            status: adjustedStatus,
            arrivalTime: adjustedArrivalTime.trim() ? adjustedArrivalTime.trim() : r.arrivalTime,
            departureTime: newDepTime,
            departureNotified: newDepTime ? true : false,
          }
          : r
      )
    );

    // Resolve an error if this was a sensor discrepancy
    setErrorCount((prev) => Math.max(0, prev - 1));

    const studentName = selectedRecordForAdjustment.name;
    setSelectedRecordForAdjustment(null);
    setToastMessage(`Attendance record and times for ${studentName} updated successfully.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const presentCount = dateRecords.length;
  const currentlyInSchoolCount = dateRecords.filter((r) => !r.departureTime).length;

  return (
    <div className="space-y-6">
      {/* Header with Date Selection in place of Tablet/Teacher Mode */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Daily Attendance Register</h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
              <span className="w-2 h-2 rounded-full bg-[#137333] animate-pulse" />
              Live
            </span>
          </div>
        </div>

        {/* Date Selection Control in place of Tablet/Teacher Mode button (Simulate Scan removed) */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-[#e2e7ee] shadow-none">
          <svg className="w-4 h-4 text-[#444746]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <label className="text-xs font-medium text-[#444746]">Date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-xs font-medium text-[#1f1f1f] bg-transparent focus:outline-none cursor-pointer"
          />
        </div>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl border border-[#c2d7fa] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#0b57d0] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Summary KPI Strip - Present Students Only */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Total Scans */}
        <div className="bg-white border border-[#e2e7ee] rounded-2xl p-5 shadow-none hover:border-[#0b57d0]/40 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#444746] uppercase tracking-wider">
              Total Scans Captured Today
            </span>
            <div className="w-9 h-9 rounded-full bg-[#e6f4ea] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#137333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 004.07 9m5.918 8.44A15.93 15.93 0 018 11" />
              </svg>
            </div>
          </div>
          <div className="flex items-baseline gap-3 my-3">
            <span className="text-3xl font-normal text-[#1f1f1f] tracking-tight">{presentCount}</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#137333]" />
              In School
            </span>
          </div>
          <p className="text-xs text-[#444746] pt-2 border-t border-[#eff3f8]">
            Verified biometric scans recorded at gate readers
          </p>
        </div>

        {/* Card 2: Currently in School */}
        <div className="bg-white border border-[#e2e7ee] rounded-2xl p-5 shadow-none hover:border-[#0b57d0]/40 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#444746] uppercase tracking-wider">
              Currently in School
            </span>
            <div className="w-9 h-9 rounded-full bg-[#d3e3fd] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#0b57d0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          <div className="flex items-baseline gap-3 my-3">
            <span className="text-3xl font-normal text-[#0b57d0] tracking-tight">{currentlyInSchoolCount}</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#d3e3fd] text-[#041e49] border border-[#c2d7fa]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0b57d0]" />
              On Premise
            </span>
          </div>
          <p className="text-xs text-[#444746] pt-2 border-t border-[#eff3f8]">
            Awaiting afternoon departure checkout scan
          </p>
        </div>

        {/* Card 3: Scan Errors Occurred */}
        <div className="bg-white border border-[#e2e7ee] rounded-2xl p-5 shadow-none hover:border-[#0b57d0]/40 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#444746] uppercase tracking-wider">
              Scan Errors Occurred
            </span>
            <div className="w-9 h-9 rounded-full bg-[#fce8e6] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#c5221f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div className="flex items-baseline gap-3 my-3">
            <span className="text-3xl font-normal text-[#c5221f] tracking-tight">{errorCount}</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5221f]" />
              Discrepancies
            </span>
          </div>
          <p className="text-xs text-[#444746] pt-2 border-t border-[#eff3f8]">
            Sensor lag / unverified departures flagged for review
          </p>
        </div>
      </div>

      {/* Real-time Scan Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#e2e7ee] shadow-[0_1px_2px_0_rgba(60,64,67,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-none">
        <div className="relative w-full flex-1 max-w-3xl">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, admission no, or roll #..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#f0f4f9] border border-transparent rounded-full focus:bg-white focus:border-[#0b57d0] focus:outline-none focus:ring-2 focus:ring-[#0b57d0]/20 transition-all text-[#1f1f1f]"
          />
          <svg
            className="w-4 h-4 text-[#444746] absolute left-3.5 top-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="text-xs text-[#444746] flex-shrink-0">
          Showing <strong className="text-[#1f1f1f]">{filteredRecords.length}</strong> present records
        </div>
      </div>

      {/* Real-Time Attendance Register Table */}
      <div className="bg-white rounded-2xl border border-[#e2e7ee] overflow-hidden shadow-none">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f8fafd] text-[#444746] font-medium uppercase border-b border-[#e2e7ee]">
                <th className="p-3.5 w-16">Roll</th>
                <th className="p-3.5 w-36">Admission No</th>
                <th className="p-3.5">Student Name</th>
                <th className="p-3.5 w-48">Arrival</th>
                <th className="p-3.5 w-48">Departured</th>
                <th className="p-3.5 text-right w-44">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eff3f8] text-[#1f1f1f]">
              {filteredRecords.map((stu, index) => (
                <tr
                  key={stu.id}
                  className={`hover:bg-[#f0f4f9] transition-colors ${index === 0 ? 'bg-[#d3e3fd]/30' : ''
                    }`}
                >
                  {/* Roll */}
                  <td className="p-3.5 font-mono text-[#444746] font-medium">
                    #{stu.rollNo}
                  </td>

                  {/* Admission No */}
                  <td className="p-3.5 font-mono text-[#1f1f1f] font-medium">
                    {stu.admissionNo}
                  </td>

                  {/* Student Name */}
                  <td className="p-3.5">
                    <div className="flex flex-col">
                      <Link
                        href={`/students/${stu.studentId}`}
                        className="font-medium text-sm text-[#1f1f1f] hover:text-[#0b57d0] transition-colors"
                      >
                        {stu.name}
                      </Link>
                      <span className="text-[11px] text-[#444746] mt-0.5">
                        {stu.grade} • Stream {stu.section}
                      </span>
                    </div>
                  </td>

                  {/* Arrival: Captured time with green indicator dot */}
                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="font-mono text-xs font-medium text-[#1f1f1f]">
                        {stu.arrivalTime}
                      </span>
                      {stu.arrivalNotified && (
                        <span
                          className="w-2 h-2 rounded-full bg-[#137333] inline-block flex-shrink-0"
                          title="Arrival push notification delivered to parent"
                        />
                      )}
                    </div>
                  </td>

                  {/* Departured: Captured time with green indicator dot */}
                  <td className="p-3.5">
                    {stu.departureTime ? (
                      <div className="inline-flex items-center gap-2">
                        <span className="font-mono text-xs font-medium text-[#1f1f1f]">
                          {stu.departureTime}
                        </span>
                        {stu.departureNotified && (
                          <span
                            className="w-2 h-2 rounded-full bg-[#137333] inline-block flex-shrink-0"
                            title="Departure push notification delivered to parent"
                          />
                        )}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2">
                        <span className="text-xs font-mono text-[#444746]">--:--</span>
                        <span className="text-[10px] text-[#0b57d0] bg-[#d3e3fd] px-2 py-0.5 rounded-full font-medium">
                          In School
                        </span>
                      </div>
                    )}
                  </td>

                  {/* Action: Icon button to change status and times */}
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => openAdjustmentModal(stu)}
                      title="Change attendance status and scan times"
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#444746] hover:text-[#0b57d0] hover:bg-[#d3e3fd] transition-colors border border-transparent hover:border-[#e2e7ee]"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#444746] text-xs">
                    No present biometric attendance records found for {selectedDate}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pop-up Window: Change Status and Times */}
      {selectedRecordForAdjustment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedRecordForAdjustment(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-lg p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
              <div>
                <h2 className="text-base font-medium text-[#1f1f1f]">Change Status & Scan Times</h2>
                <p className="text-xs text-[#444746] mt-0.5">
                  Administrative adjustment for attendance status, arrival time, or departure time.
                </p>
              </div>
              <button
                onClick={() => setSelectedRecordForAdjustment(null)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1.5 rounded-full hover:bg-[#e2e7ee] transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#f8fafd] p-3 rounded-2xl border border-[#e2e7ee] flex items-center justify-between text-xs">
              <div>
                <span className="font-medium text-[#1f1f1f] block">{selectedRecordForAdjustment.name}</span>
                <span className="text-[#444746] font-mono">
                  {selectedRecordForAdjustment.admissionNo} • Roll #{selectedRecordForAdjustment.rollNo} • {selectedRecordForAdjustment.grade} {selectedRecordForAdjustment.section}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[#444746] block">Reader Terminal:</span>
                <span className="font-medium text-[#1f1f1f]">{selectedRecordForAdjustment.terminal}</span>
              </div>
            </div>

            <div className="space-y-3.5">
              {/* Status Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#444746]">Attendance Status *</label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { value: 'PRESENT', label: 'Present (In School)' },
                      { value: 'LATE', label: 'Late Arrival' },
                      { value: 'EXCUSED', label: 'Excused Leave' },
                      { value: 'ABSENT', label: 'Absent (Correction)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAdjustedStatus(opt.value)}
                      className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-colors ${adjustedStatus === opt.value
                          ? 'border-[#0b57d0] bg-[#d3e3fd] text-[#041e49]'
                          : 'border-[#e2e7ee] bg-white text-[#1f1f1f] hover:bg-[#f0f4f9]'
                        }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Arrival & Departure Times */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-[#444746]">Arrival Time *</label>
                    <button
                      type="button"
                      onClick={() => {
                        const now = new Date();
                        setAdjustedArrivalTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                      }}
                      className="text-[10px] text-[#0b57d0] hover:underline"
                    >
                      Set Now
                    </button>
                  </div>
                  <input
                    type="text"
                    value={adjustedArrivalTime}
                    onChange={(e) => setAdjustedArrivalTime(e.target.value)}
                    placeholder="e.g. 07:15 AM"
                    className="px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:ring-2 focus:ring-[#0b57d0]/20 focus:border-[#0b57d0]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-[#444746]">Departure Time</label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const now = new Date();
                          setAdjustedDepartureTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                        }}
                        className="text-[10px] text-[#0b57d0] hover:underline"
                      >
                        Set Now
                      </button>
                      <span className="text-[#c4c7c5]">•</span>
                      <button
                        type="button"
                        onClick={() => setAdjustedDepartureTime('')}
                        className="text-[10px] text-[#444746] hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={adjustedDepartureTime}
                    onChange={(e) => setAdjustedDepartureTime(e.target.value)}
                    placeholder="e.g. 01:45 PM"
                    className="px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:ring-2 focus:ring-[#0b57d0]/20 focus:border-[#0b57d0]"
                  />
                </div>
              </div>

              {/* Reason */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#444746]">Adjustment Reason</label>
                <select
                  value={adjustmentReason}
                  onChange={(e) => setAdjustmentReason(e.target.value)}
                  className="px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:ring-2 focus:ring-[#0b57d0]/20 focus:border-[#0b57d0]"
                >
                  <option value="Biometric Reader Sensor Lag">Biometric Reader Sensor Lag</option>
                  <option value="Scanner Clock Synchronization Drift">Scanner Clock Synchronization Drift</option>
                  <option value="Manual Exit Checkout Without Scan">Manual Exit Checkout Without Scan</option>
                  <option value="Special Permission Early Departure">Special Permission Early Departure</option>
                  <option value="Teacher / Administrator Verified Correction">Teacher / Administrator Verified Correction</option>
                </select>
              </div>

              {/* Notify Parent Toggle */}
              <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={notifyParentOnAdjustment}
                  onChange={(e) => setNotifyParentOnAdjustment(e.target.checked)}
                  className="mt-0.5 rounded border-[#e2e7ee] text-[#0b57d0] focus:ring-[#0b57d0]"
                />
                <div className="text-xs">
                  <span className="font-medium text-[#1f1f1f] block">Dispatch Update Push Notification</span>
                  <span className="text-[#444746]">
                    Inform the connected parental account of this timing and status correction.
                  </span>
                </div>
              </label>
            </div>

            <div className="pt-4 border-t border-[#e2e7ee] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedRecordForAdjustment(null)}
                className="px-4 py-2 border border-[#e2e7ee] text-[#444746] hover:text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAdjustment}
                className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-none"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
