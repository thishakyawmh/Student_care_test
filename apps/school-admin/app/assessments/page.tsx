'use client';

import React, { useState } from 'react';
import { DataTable, Column, ConfirmationModal, InputField } from '@student-care/shared-ui';
import {
  mockAssessments,
  mockStudentMarks,
  AssessmentRecord,
  StudentExamMark,
} from '@/lib/mock-data/school-data';

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState<AssessmentRecord[]>(mockAssessments);
  const [selectedTerm, setSelectedTerm] = useState('Term 1');
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentRecord | null>(null);
  const [editingMarks, setEditingMarks] = useState<StudentExamMark[]>([]);
  const [showMarkEntryModal, setShowMarkEntryModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New assessment form
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newGrade, setNewGrade] = useState('Grade 4');
  const [newMaxMarks, setNewMaxMarks] = useState(100);

  const filteredAssessments = assessments.filter(
    (a) => a.term === selectedTerm
  );

  const openMarkEntry = (assessment: AssessmentRecord) => {
    setSelectedAssessment(assessment);
    const marks = mockStudentMarks[assessment.id] || mockStudentMarks['asm-01'];
    setEditingMarks([...marks]);
    setShowMarkEntryModal(true);
  };

  const calculateGrade = (score: number): 'A' | 'B' | 'C' | 'S' | 'F' => {
    if (score >= 75) return 'A';
    if (score >= 65) return 'B';
    if (score >= 50) return 'C';
    if (score >= 35) return 'S';
    return 'F';
  };

  const updateScore = (index: number, score: number) => {
    const validScore = Math.max(0, Math.min(100, score || 0));
    setEditingMarks((prev) => {
      const copy = [...prev];
      copy[index] = {
        ...copy[index],
        marks: validScore,
        gradeLetter: calculateGrade(validScore),
      };
      return copy;
    });
  };

  const saveMarks = () => {
    setShowMarkEntryModal(false);
    setToastMessage(`Marks saved for ${selectedAssessment?.title}.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePublish = (assessment: AssessmentRecord) => {
    setSelectedAssessment(assessment);
    setShowPublishModal(true);
  };

  const confirmPublish = () => {
    if (selectedAssessment) {
      setAssessments((prev) =>
        prev.map((a) =>
          a.id === selectedAssessment.id ? { ...a, published: true, publishedDate: new Date().toISOString().split('T')[0] } : a
        )
      );
      setShowPublishModal(false);
      setToastMessage(`${selectedAssessment.title} published. Caregivers notified via mobile app.`);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleCreateAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newAsm: AssessmentRecord = {
      id: `asm-${Date.now()}`,
      title: newTitle.trim(),
      term: selectedTerm as AssessmentRecord['term'],
      academicYear: 2026,
      grade: newGrade,
      subject: newSubject,
      maxMarks: newMaxMarks,
      published: false,
      averageScore: 0,
      submissionProgress: 0,
    };

    setAssessments([newAsm, ...assessments]);
    setShowCreateModal(false);
    setNewTitle('');
    setToastMessage(`Assessment "${newAsm.title}" created. Ready for mark entry.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const columns: Column<AssessmentRecord>[] = [
    {
      key: 'title',
      header: 'Assessment & Subject',
      render: (a) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[#1f1f1f]">{a.title}</span>
          <div className="flex items-center gap-2 text-xs text-[#444746]">
            <span className="text-[#0b57d0] font-medium">{a.grade}</span>
            <span>•</span>
            <span>{a.subject}</span>
            <span>•</span>
            <span>Max Marks: {a.maxMarks}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'progress',
      header: 'Mark Entry Progress',
      render: (a) => (
        <div className="w-40 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#444746]">{a.submissionProgress}% entered</span>
            <span className="font-medium text-[#1f1f1f]">
              {a.averageScore ? `${a.averageScore} avg` : '—'}
            </span>
          </div>
          <div className="w-full bg-[#f0f4f9] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#0b57d0] h-full rounded-full"
              style={{ width: `${a.submissionProgress}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'published',
      header: 'Status',
      align: 'center',
      render: (a) =>
        a.published ? (
          <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#e6f4ea] text-[#137333] border border-[#34a853]/20">
            Published
          </span>
        ) : (
          <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#fef7e0] text-[#b06000] border border-[#fef7e0]">
            Draft / Pending
          </span>
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (a) => (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => openMarkEntry(a)}
            className="px-3.5 py-1 text-xs font-medium text-[#0b57d0] bg-[#d3e3fd] hover:bg-[#c2d7fa] rounded-full transition-colors"
          >
            Enter Marks
          </button>
          {!a.published && (
            <button
              onClick={() => handlePublish(a)}
              className="px-3.5 py-1 text-xs font-medium text-white bg-[#137333] hover:bg-[#0f5132] rounded-full transition-colors shadow-none"
            >
              Publish →
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Assessments & Mark Entry</h1>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-none"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Assessment</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 bg-[#d3e3fd] text-[#041e49] text-xs font-medium rounded-2xl border border-[#c2d7fa] flex items-center justify-between">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-[#0b57d0]">✕</button>
        </div>
      )}

      {/* Term Selector */}
      <div className="flex items-center gap-2">
        {['Term 1', 'Term 2', 'Term 3'].map((term) => (
          <button
            key={term}
            onClick={() => setSelectedTerm(term)}
            className={`px-4 py-1.5 text-xs font-medium rounded-full transition-colors ${
              selectedTerm === term
                ? 'bg-[#0b57d0] text-white shadow-none'
                : 'bg-white border border-[#e2e7ee] text-[#444746] hover:bg-[#e2e7ee]'
            }`}
          >
            {term} 2026
          </button>
        ))}
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredAssessments}
        keyExtractor={(item) => item.id}
        emptyMessage="No assessments recorded for this term."
      />

      {/* Mark Entry Modal */}
      {showMarkEntryModal && selectedAssessment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMarkEntryModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-2xl max-h-[85vh] p-6 shadow-google-modal flex flex-col gap-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
              <div>
                <h2 className="text-base font-medium text-[#1f1f1f]">
                  Mark Entry: {selectedAssessment.title}
                </h2>
                <p className="text-xs text-[#444746]">
                  {selectedAssessment.grade} • Max Score: {selectedAssessment.maxMarks} • Grading Scale: A(75+), B(65+), C(50+), S(35+), F(&lt;35)
                </p>
              </div>
              <button
                onClick={() => setShowMarkEntryModal(false)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1 rounded-full hover:bg-[#e2e7ee]"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#f8fafd] text-[#444746] font-medium uppercase border-b border-[#e2e7ee]">
                    <th className="p-3">Admission No</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3 w-28 text-center">Score (/100)</th>
                    <th className="p-3 text-center">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff3f8]">
                  {editingMarks.map((m, idx) => (
                    <tr key={m.studentId} className="hover:bg-[#f0f4f9] transition-colors">
                      <td className="p-3 font-mono text-[#444746]">{m.admissionNo}</td>
                      <td className="p-3 font-medium text-[#1f1f1f]">{m.studentName}</td>
                      <td className="p-3 text-center">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={m.marks}
                          onChange={(e) => updateScore(idx, parseInt(e.target.value) || 0)}
                          className="w-16 px-2 py-1 text-center font-medium text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                        />
                      </td>
                      <td className="p-3 text-center">
                        <span className="px-2.5 py-0.5 rounded-full font-medium bg-[#d3e3fd] text-[#041e49]">
                          {m.gradeLetter}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-[#e2e7ee] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowMarkEntryModal(false)}
                className="px-5 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveMarks}
                className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
              >
                Save Mark Records
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Assessment Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCreateModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-[28px] border border-[#e2e7ee] w-full max-w-md p-6 shadow-google-modal space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e7ee]">
              <h2 className="text-base font-medium text-[#1f1f1f]">Create New Assessment</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[#444746] hover:text-[#1f1f1f] p-1 rounded-full hover:bg-[#e2e7ee]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAssessment} className="space-y-3">
              <InputField
                label="Assessment Title *"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Mid-Term Science Evaluation"
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#444746]">Subject</label>
                  <select
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="English">English</option>
                    <option value="Sinhala">Sinhala</option>
                    <option value="Buddhism">Buddhism</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#444746]">Grade</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="px-3.5 py-2 text-xs bg-white border border-[#e2e7ee] rounded-lg text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                  >
                    <option value="Grade 4">Grade 4</option>
                    <option value="Grade 7">Grade 7</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 12">Grade 12</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e2e7ee] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2 border border-[#e2e7ee] text-[#1f1f1f] text-xs font-medium rounded-full hover:bg-[#e2e7ee]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0b57d0] text-white text-xs font-medium rounded-full hover:bg-[#0842a0]"
                >
                  Create Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Publish Confirmation Modal */}
      <ConfirmationModal
        isOpen={showPublishModal}
        title="Publish Official Marks to Mobile App"
        description={`Are you sure you want to officially publish results for "${selectedAssessment?.title}"? Guardians will immediately see updated term marks on the Student Care mobile app.`}
        confirmLabel="Publish to Guardians"
        cancelLabel="Review Again"
        onConfirm={confirmPublish}
        onClose={() => setShowPublishModal(false)}
      />
    </div>
  );
}

