'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Stepper, InputField, Button } from '@student-care/shared-ui';

interface RegistrationFormData {
  // Step 1: Institutional Details
  name: string;
  code: string;
  type: string;
  category: string;
  province: string;
  district: string;
  zone: string;
  division: string;
  address: string;

  // Step 2: Administrative Contact
  principalName: string;
  contactEmail: string;
  contactPhone: string;
  adminName: string;
  adminEmail: string;
  adminPhone: string;

  // Step 3: Confirmation
  agreedToTerms: boolean;
}

const initialForm: RegistrationFormData = {
  name: '',
  code: '',
  type: 'Public',
  category: 'National School (Co-ed)',
  province: 'Western',
  district: 'Colombo',
  zone: 'Colombo Central',
  division: 'Colombo',
  address: '',
  principalName: '',
  contactEmail: '',
  contactPhone: '',
  adminName: '',
  adminEmail: '',
  adminPhone: '',
  agreedToTerms: false,
};

export default function RegisterSchoolPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<RegistrationFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdSchoolId, setCreatedSchoolId] = useState('');

  const steps = [
    { title: 'School Details', description: 'Institutional info & location' },
    { title: 'Administrator', description: 'Principal & portal head' },
    { title: 'Review & Confirm', description: 'Verify accreditation' },
  ];

  const updateField = <K extends keyof RegistrationFormData>(
    field: K,
    value: RegistrationFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateStep1 = () => {
    const errs: Partial<Record<keyof RegistrationFormData, string>> = {};
    if (!formData.name.trim()) errs.name = 'School name is required';
    if (!formData.code.trim()) errs.code = 'School code (e.g., COL-SCH-01) is required';
    if (!formData.address.trim()) errs.address = 'Campus address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Partial<Record<keyof RegistrationFormData, string>> = {};
    if (!formData.principalName.trim()) errs.principalName = 'Principal name is required';
    if (!formData.contactEmail.trim() || !formData.contactEmail.includes('@')) {
      errs.contactEmail = 'A valid official email is required';
    }
    if (!formData.contactPhone.trim()) errs.contactPhone = 'Official contact phone is required';
    if (!formData.adminName.trim()) errs.adminName = 'School admin name is required';
    if (!formData.adminEmail.trim() || !formData.adminEmail.includes('@')) {
      errs.adminEmail = 'School admin email is required for invitation';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (validateStep1()) setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedToTerms) {
      setErrors((prev) => ({ ...prev, agreedToTerms: 'You must confirm accreditation compliance' }));
      return;
    }

    const generatedId = `SC-SCH-0${Math.floor(Math.random() * 89) + 13}`;
    setCreatedSchoolId(generatedId);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <div className="bg-white rounded-2xl border border-[#e2e7ee] p-8 text-center space-y-6 shadow-none">
          <div className="w-16 h-16 bg-[#e6f4ea] text-[#137333] rounded-full flex items-center justify-center mx-auto border border-[#34a853]/20">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">School Successfully Registered!</h1>
            <p className="text-sm text-[#444746]">
              <span className="font-medium text-[#1f1f1f]">{formData.name}</span> has been provisioned on the Student Care platform.
            </p>
          </div>

          <div className="p-4 bg-[#f8fafd] rounded-2xl border border-[#e2e7ee] text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#444746]">School System ID:</span>
              <span className="font-mono font-medium text-[#1f1f1f]">{createdSchoolId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#444746]">Initial Status:</span>
              <span className="font-medium text-[#b06000] bg-[#fef7e0] px-2.5 py-0.5 rounded-full">Pending Verification</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#444746]">Admin Invitation Email:</span>
              <span className="font-medium text-[#1f1f1f]">{formData.adminEmail}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href={`/schools/${createdSchoolId}`}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors"
            >
              View School Profile
            </Link>
            <button
              onClick={() => {
                setFormData(initialForm);
                setCurrentStep(1);
                setIsSuccess(false);
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-white border border-[#e2e7ee] text-[#1f1f1f] text-sm font-medium rounded-full hover:bg-[#e2e7ee] transition-colors"
            >
              Register Another School
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <Link
          href="/schools"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0b57d0] hover:underline mb-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Schools</span>
        </Link>
        <h1 className="text-[26px] font-medium text-[#1f1f1f] tracking-tight">Register New School</h1>
        <p className="text-sm text-[#444746]">
          Onboard a school onto the national platform and invite its primary school administrator.
        </p>
      </div>

      {/* Stepper */}
      <Stepper steps={steps} currentStep={currentStep} />

      {/* Wizard Form Cards */}
      <div className="bg-white rounded-2xl border border-[#e2e7ee] p-6 md:p-8 shadow-none">
        {/* Step 1: Institutional Info */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-base font-medium text-[#1f1f1f] pb-2 border-b border-[#e2e7ee]">
              Step 1: School Identity & Location
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Official School Name *"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g., Maliyadeva College"
                error={errors.name}
              />
              <InputField
                label="School Code *"
                value={formData.code}
                onChange={(e) => updateField('code', e.target.value)}
                placeholder="e.g., KUR-MALI-01"
                error={errors.code}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#444746]">Institution Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => updateField('type', e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-white border border-[#e2e7ee] text-sm text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                >
                  <option value="Public">Public / Government</option>
                  <option value="Semi-Government">Semi-Government / Assisted</option>
                  <option value="Private">Private Autonomous</option>
                  <option value="International">International School</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#444746]">Category / Gender</label>
                <select
                  value={formData.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-white border border-[#e2e7ee] text-sm text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                >
                  <option value="National School (Co-ed)">National School (Co-ed)</option>
                  <option value="National School (Boys)">National School (Boys)</option>
                  <option value="National School (Girls)">National School (Girls)</option>
                  <option value="Provincial School (Co-ed)">Provincial School (Co-ed)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#444746]">Province</label>
                <select
                  value={formData.province}
                  onChange={(e) => updateField('province', e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-white border border-[#e2e7ee] text-sm text-[#1f1f1f] focus:outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
                >
                  <option value="Western">Western Province</option>
                  <option value="Central">Central Province</option>
                  <option value="Southern">Southern Province</option>
                  <option value="Northern">Northern Province</option>
                  <option value="Eastern">Eastern Province</option>
                  <option value="North Western">North Western Province</option>
                  <option value="North Central">North Central Province</option>
                  <option value="Uva">Uva Province</option>
                  <option value="Sabaragamuwa">Sabaragamuwa Province</option>
                </select>
              </div>

              <InputField
                label="District *"
                value={formData.district}
                onChange={(e) => updateField('district', e.target.value)}
                placeholder="e.g., Kurunegala"
              />

              <InputField
                label="Education Zone"
                value={formData.zone}
                onChange={(e) => updateField('zone', e.target.value)}
                placeholder="e.g., Kurunegala Zone"
              />

              <InputField
                label="Divisional Secretariat"
                value={formData.division}
                onChange={(e) => updateField('division', e.target.value)}
                placeholder="e.g., Kurunegala West"
              />

              <div className="md:col-span-2">
                <InputField
                  label="Campus Address *"
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="e.g., Negombo Road, Kurunegala"
                  error={errors.address}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Administrative Info */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-base font-medium text-[#1f1f1f] pb-2 border-b border-[#e2e7ee]">
              Step 2: Leadership & Administrator Contact
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Principal / Head of Institution *"
                value={formData.principalName}
                onChange={(e) => updateField('principalName', e.target.value)}
                placeholder="e.g., Mr. Ranjith Bandara"
                error={errors.principalName}
              />

              <InputField
                label="Official Institution Phone *"
                value={formData.contactPhone}
                onChange={(e) => updateField('contactPhone', e.target.value)}
                placeholder="+94 37 222 2841"
                error={errors.contactPhone}
              />

              <div className="md:col-span-2">
                <InputField
                  label="Official School Email *"
                  value={formData.contactEmail}
                  onChange={(e) => updateField('contactEmail', e.target.value)}
                  placeholder="admin@maliyadeva.edu.lk"
                  error={errors.contactEmail}
                />
              </div>

              <div className="md:col-span-2 pt-2 border-t border-[#eff3f8]">
                <h3 className="text-xs font-medium text-[#0b57d0] uppercase tracking-wider mb-2">
                  Primary Portal Administrator (Invitee)
                </h3>
              </div>

              <InputField
                label="Administrator Full Name *"
                value={formData.adminName}
                onChange={(e) => updateField('adminName', e.target.value)}
                placeholder="e.g., Nimal Senanayake"
                error={errors.adminName}
              />

              <InputField
                label="Administrator Work Email *"
                value={formData.adminEmail}
                onChange={(e) => updateField('adminEmail', e.target.value)}
                placeholder="n.senanayake@maliyadeva.edu.lk"
                error={errors.adminEmail}
              />
            </div>
          </div>
        )}

        {/* Step 3: Review & Submit */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-base font-medium text-[#1f1f1f] pb-2 border-b border-[#e2e7ee]">
              Step 3: Verification & Accreditation Review
            </h2>

            <div className="bg-[#f8fafd] rounded-2xl p-5 border border-[#e2e7ee] space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[#444746] block">School Name</span>
                  <span className="font-medium text-[#1f1f1f]">{formData.name}</span>
                </div>
                <div>
                  <span className="text-[#444746] block">Code</span>
                  <span className="font-medium text-[#1f1f1f] font-mono">{formData.code}</span>
                </div>
                <div>
                  <span className="text-[#444746] block">Type & Category</span>
                  <span className="font-medium text-[#1f1f1f]">
                    {formData.type} • {formData.category}
                  </span>
                </div>
                <div>
                  <span className="text-[#444746] block">Jurisdiction</span>
                  <span className="font-medium text-[#1f1f1f]">
                    {formData.province} Prov. / {formData.district}
                  </span>
                </div>
                <div>
                  <span className="text-[#444746] block">Principal</span>
                  <span className="font-medium text-[#1f1f1f]">{formData.principalName}</span>
                </div>
                <div>
                  <span className="text-[#444746] block">Portal Invitee</span>
                  <span className="font-medium text-[#1f1f1f]">
                    {formData.adminName} ({formData.adminEmail})
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#1f1f1f]">
                <input
                  type="checkbox"
                  checked={formData.agreedToTerms}
                  onChange={(e) => updateField('agreedToTerms', e.target.checked)}
                  className="mt-0.5 rounded border-[#e2e7ee] text-[#0b57d0] focus:ring-[#0b57d0]"
                />
                <span>
                  I confirm this institution holds valid school registration and agree to adhere to the National Student Care data privacy standards.
                </span>
              </label>
              {errors.agreedToTerms && (
                <p className="text-xs text-[#c5221f] mt-1">{errors.agreedToTerms}</p>
              )}
            </div>
          </div>
        )}

        {/* Wizard Controls */}
        <div className="mt-8 pt-4 border-t border-[#e2e7ee] flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="px-5 py-2.5 border border-[#e2e7ee] text-[#1f1f1f] text-sm font-medium rounded-full hover:bg-[#e2e7ee] transition-colors"
            >
              Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-none"
            >
              Next Step →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors shadow-none"
            >
              Confirm & Register School
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

