'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DistrictDistribution, ProvinceDistribution } from '@student-care/shared-types';

export const mockProvinceMapData: (ProvinceDistribution & {
  id: string;
  centroid: { x: number; y: number };
  path: string;
  districts: string[];
  topSchools: string[];
  attendanceRate: number;
})[] = [
  {
    id: 'northern',
    province: 'Northern',
    schoolCount: 4,
    studentCount: 3400,
    percentage: 7.0,
    attendanceRate: 93.4,
    centroid: { x: 145, y: 110 },
    // Northern Province (Jaffna, Kilinochchi, Mannar, Vavuniya, Mullaitivu)
    path: 'M 100 65 L 125 50 L 155 58 L 180 75 L 225 105 L 205 145 L 165 170 L 130 170 L 85 145 L 80 120 L 95 90 Z',
    districts: ['Jaffna', 'Kilinochchi', 'Mannar', 'Mullaitivu', 'Vavuniya'],
    topSchools: ['Jaffna Central College', 'Hartley College, Point Pedro', 'St. Patrick\'s College'],
  },
  {
    id: 'north-central',
    province: 'North Central',
    schoolCount: 3,
    studentCount: 2800,
    percentage: 5.7,
    attendanceRate: 94.1,
    centroid: { x: 185, y: 220 },
    // North Central (Anuradhapura, Polonnaruwa)
    path: 'M 130 170 L 165 170 L 205 145 L 235 185 L 255 245 L 210 270 L 165 270 L 125 240 L 115 200 Z',
    districts: ['Anuradhapura', 'Polonnaruwa'],
    topSchools: ['Anuradhapura Central College', 'Topawewa National School'],
  },
  {
    id: 'north-western',
    province: 'North Western',
    schoolCount: 5,
    studentCount: 4600,
    percentage: 9.4,
    attendanceRate: 95.0,
    centroid: { x: 120, y: 290 },
    // North Western (Puttalam, Kurunegala)
    path: 'M 115 200 L 125 240 L 165 270 L 160 325 L 125 340 L 95 330 L 70 260 L 75 220 Z',
    districts: ['Kurunegala', 'Puttalam'],
    topSchools: ['Maliyadeva College (Kurunegala)', 'St. Anne\'s College', 'Joseph Vaz College'],
  },
  {
    id: 'central',
    province: 'Central',
    schoolCount: 8,
    studentCount: 7850,
    percentage: 16.1,
    attendanceRate: 96.2,
    centroid: { x: 195, y: 325 },
    // Central (Matale, Kandy, Nuwara Eliya)
    path: 'M 165 270 L 210 270 L 230 300 L 225 355 L 195 375 L 165 370 L 160 325 Z',
    districts: ['Kandy', 'Matale', 'Nuwara Eliya'],
    topSchools: ['Kingswood College (Kandy)', 'Dharmaraja College', 'Trinity College', 'St. Anthony\'s Girls'],
  },
  {
    id: 'eastern',
    province: 'Eastern',
    schoolCount: 4,
    studentCount: 3100,
    percentage: 6.4,
    attendanceRate: 92.8,
    centroid: { x: 285, y: 275 },
    // Eastern (Trincomalee, Batticaloa, Ampara)
    path: 'M 225 105 L 250 145 L 275 185 L 325 260 L 335 320 L 305 355 L 260 345 L 230 300 L 210 270 L 255 245 L 235 185 Z',
    districts: ['Trincomalee', 'Batticaloa', 'Ampara'],
    topSchools: ['St. Michael\'s College, Batticaloa', 'R.K.M. Sri Koneswara Hindu College'],
  },
  {
    id: 'western',
    province: 'Western',
    schoolCount: 12,
    studentCount: 14200,
    percentage: 29.1,
    attendanceRate: 96.8,
    centroid: { x: 95, y: 380 },
    // Western (Colombo, Gampaha, Kalutara)
    path: 'M 95 330 L 125 340 L 140 375 L 115 425 L 85 415 L 75 370 L 90 345 Z',
    districts: ['Colombo', 'Gampaha', 'Kalutara'],
    topSchools: ['Ananda College (Colombo 10)', 'Visakha Vidyalaya', 'Royal College', 'Nalanda College'],
  },
  {
    id: 'sabaragamuwa',
    province: 'Sabaragamuwa',
    schoolCount: 4,
    studentCount: 3600,
    percentage: 7.4,
    attendanceRate: 94.5,
    centroid: { x: 155, y: 375 },
    // Sabaragamuwa (Ratnapura, Kegalle)
    path: 'M 125 340 L 160 325 L 165 370 L 195 375 L 180 415 L 145 425 L 140 375 Z',
    districts: ['Ratnapura', 'Kegalle'],
    topSchools: ['Seevali Central College, Ratnapura', 'St. Joseph\'s Balika Vidyalaya, Kegalle'],
  },
  {
    id: 'uva',
    province: 'Uva',
    schoolCount: 3,
    studentCount: 2300,
    percentage: 4.7,
    attendanceRate: 93.9,
    centroid: { x: 250, y: 370 },
    // Uva (Badulla, Monaragala)
    path: 'M 225 355 L 260 345 L 305 355 L 285 420 L 235 435 L 195 405 L 195 375 Z',
    districts: ['Badulla', 'Monaragala'],
    topSchools: ['Dharmadutha College, Badulla', 'Badulla Central College'],
  },
  {
    id: 'southern',
    province: 'Southern',
    schoolCount: 7,
    studentCount: 6900,
    percentage: 14.2,
    attendanceRate: 95.8,
    centroid: { x: 180, y: 460 },
    // Southern (Galle, Matara, Hambantota)
    path: 'M 115 425 L 145 425 L 180 415 L 235 435 L 285 420 L 265 470 L 215 485 L 165 485 L 120 465 Z',
    districts: ['Galle', 'Matara', 'Hambantota'],
    topSchools: ['Mahinda College (Galle)', 'Rahula College (Matara)', 'Southlands College', 'St. Aloysius\' College'],
  },
];

export const mockDistrictMapData: DistrictDistribution[] = [
  // Western
  {
    district: 'Colombo',
    province: 'Western',
    schoolCount: 6,
    studentCount: 7200,
    attendanceRate: 97.1,
    topSchools: ['Ananda College', 'Visakha Vidyalaya', 'Royal College'],
    x: 82,
    y: 366,
  },
  {
    district: 'Gampaha',
    province: 'Western',
    schoolCount: 4,
    studentCount: 4600,
    attendanceRate: 96.5,
    topSchools: ['Bandaranayake College', 'Holy Cross College'],
    x: 98,
    y: 342,
  },
  {
    district: 'Kalutara',
    province: 'Western',
    schoolCount: 2,
    studentCount: 2400,
    attendanceRate: 95.9,
    topSchools: ['Kalutara Vidyalaya', 'Tissa Central College'],
    x: 96,
    y: 405,
  },
  // Central
  {
    district: 'Kandy',
    province: 'Central',
    schoolCount: 4,
    studentCount: 4200,
    attendanceRate: 96.8,
    topSchools: ['Kingswood College', 'Dharmaraja College', 'Trinity College'],
    x: 184,
    y: 327,
  },
  {
    district: 'Matale',
    province: 'Central',
    schoolCount: 2,
    studentCount: 1900,
    attendanceRate: 95.4,
    topSchools: ['Vijaya College, Matale', 'St. Thomas\' College'],
    x: 182,
    y: 295,
  },
  {
    district: 'Nuwara Eliya',
    province: 'Central',
    schoolCount: 2,
    studentCount: 1750,
    attendanceRate: 94.7,
    topSchools: ['Gamini National School', 'Holy Trinity College'],
    x: 204,
    y: 362,
  },
  // Southern
  {
    district: 'Galle',
    province: 'Southern',
    schoolCount: 3,
    studentCount: 3100,
    attendanceRate: 96.2,
    topSchools: ['Mahinda College', 'Southlands College', 'Richmond College'],
    x: 128,
    y: 458,
  },
  {
    district: 'Matara',
    province: 'Southern',
    schoolCount: 2,
    studentCount: 2200,
    attendanceRate: 95.8,
    topSchools: ['Rahula College', 'Sujatha Vidyalaya'],
    x: 173,
    y: 472,
  },
  {
    district: 'Hambantota',
    province: 'Southern',
    schoolCount: 2,
    studentCount: 1600,
    attendanceRate: 94.9,
    topSchools: ['Theraputta National School', 'St. Mary\'s College'],
    x: 246,
    y: 450,
  },
  // North Western
  {
    district: 'Kurunegala',
    province: 'North Western',
    schoolCount: 3,
    studentCount: 2800,
    attendanceRate: 95.3,
    topSchools: ['Maliyadeva College', 'Maliyadeva Balika', 'St. Anne\'s College'],
    x: 147,
    y: 306,
  },
  {
    district: 'Puttalam',
    province: 'North Western',
    schoolCount: 2,
    studentCount: 1800,
    attendanceRate: 94.2,
    topSchools: ['Joseph Vaz College, Wennappuwa', 'Zahira College'],
    x: 82,
    y: 256,
  },
  // Northern
  {
    district: 'Jaffna',
    province: 'Northern',
    schoolCount: 2,
    studentCount: 1800,
    attendanceRate: 94.5,
    topSchools: ['Jaffna Central College', 'Hartley College'],
    x: 110,
    y: 65,
  },
  {
    district: 'Kilinochchi',
    province: 'Northern',
    schoolCount: 1,
    studentCount: 650,
    attendanceRate: 92.4,
    topSchools: ['Kilinochchi Central College'],
    x: 152,
    y: 98,
  },
  {
    district: 'Mannar',
    province: 'Northern',
    schoolCount: 1,
    studentCount: 500,
    attendanceRate: 92.1,
    topSchools: ['St. Xavier\'s Boys College'],
    x: 92,
    y: 138,
  },
  {
    district: 'Vavuniya',
    province: 'Northern',
    schoolCount: 0,
    studentCount: 250,
    attendanceRate: 91.0,
    topSchools: ['Vavuniya Tamil Maha Vidyalayam'],
    x: 166,
    y: 167,
  },
  {
    district: 'Mullaitivu',
    province: 'Northern',
    schoolCount: 0,
    studentCount: 200,
    attendanceRate: 90.8,
    topSchools: ['Mulliyawalai Vidyananda College'],
    x: 208,
    y: 112,
  },
  // Eastern
  {
    district: 'Trincomalee',
    province: 'Eastern',
    schoolCount: 2,
    studentCount: 1400,
    attendanceRate: 93.6,
    topSchools: ['Sri Koneswara Hindu College', 'St. Joseph\'s College'],
    x: 265,
    y: 186,
  },
  {
    district: 'Batticaloa',
    province: 'Eastern',
    schoolCount: 1,
    studentCount: 1000,
    attendanceRate: 93.0,
    topSchools: ['St. Michael\'s College'],
    x: 312,
    y: 279,
  },
  {
    district: 'Ampara',
    province: 'Eastern',
    schoolCount: 1,
    studentCount: 700,
    attendanceRate: 91.8,
    topSchools: ['D.S. Senanayake National College'],
    x: 315,
    y: 330,
  },
  // North Central
  {
    district: 'Anuradhapura',
    province: 'North Central',
    schoolCount: 2,
    studentCount: 1900,
    attendanceRate: 94.6,
    topSchools: ['Anuradhapura Central College', 'Swarnapali Balika'],
    x: 154,
    y: 215,
  },
  {
    district: 'Polonnaruwa',
    province: 'North Central',
    schoolCount: 1,
    studentCount: 900,
    attendanceRate: 93.5,
    topSchools: ['Royal Central College, Polonnaruwa'],
    x: 228,
    y: 242,
  },
  // Sabaragamuwa
  {
    district: 'Ratnapura',
    province: 'Sabaragamuwa',
    schoolCount: 2,
    studentCount: 2100,
    attendanceRate: 94.8,
    topSchools: ['Seevali Central College', 'Ferguson High School'],
    x: 154,
    y: 396,
  },
  {
    district: 'Kegalle',
    province: 'Sabaragamuwa',
    schoolCount: 2,
    studentCount: 1500,
    attendanceRate: 94.1,
    topSchools: ['Kegalu Vidyalaya', 'St. Joseph\'s Balika'],
    x: 146,
    y: 345,
  },
  // Uva
  {
    district: 'Badulla',
    province: 'Uva',
    schoolCount: 2,
    studentCount: 1550,
    attendanceRate: 94.2,
    topSchools: ['Dharmadutha College', 'Badulla Central College'],
    x: 241,
    y: 362,
  },
  {
    district: 'Monaragala',
    province: 'Uva',
    schoolCount: 1,
    studentCount: 750,
    attendanceRate: 92.5,
    topSchools: ['Mahanama Central College'],
    x: 278,
    y: 382,
  },
];

export function SriLankaMapDistribution() {
  const [viewMode, setViewMode] = useState<'province' | 'district'>('province');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('western');
  const [selectedDistrictName, setSelectedDistrictName] = useState<string>('Colombo');
  const [hoveredEntity, setHoveredEntity] = useState<string | null>(null);

  const selectedProvince =
    mockProvinceMapData.find((p) => p.id === selectedProvinceId) || mockProvinceMapData[5];

  const selectedDistrict =
    mockDistrictMapData.find((d) => d.district === selectedDistrictName) || mockDistrictMapData[0];

  const totalSchools = 48;
  const totalStudents = 48750;

  // Color generator based on school density
  const getProvinceColor = (count: number, isSelected: boolean, isHovered: boolean) => {
    if (isSelected) return '#6750a4'; // Active Primary Purple
    if (isHovered) return '#7f67be';
    if (count >= 10) return '#9a82db';
    if (count >= 6) return '#b69df8';
    if (count >= 4) return '#c8bbf2';
    return '#eaddff';
  };

  const getDistrictRadius = (count: number) => {
    if (count >= 5) return 13;
    if (count >= 3) return 11;
    if (count >= 1) return 9;
    return 7;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#cac4d0] shadow-xs overflow-hidden">
      {/* Header bar */}
      <div className="p-6 border-b border-[#cac4d0]/60 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-white via-[#fcfbfe] to-[#f7f2fa]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#eaddff] text-[#21005d] text-xs font-bold uppercase tracking-wider">
              <svg className="w-3.5 h-3.5 text-[#6750a4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Sri Lanka Geographic Coverage
            </span>
            <span className="text-xs text-[#79747e] font-medium hidden sm:inline">• 9 Provinces • 25 Districts</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#1d1b20]">
            National School & Student Geographic Distribution
          </h2>
          <p className="text-xs text-[#49454f]">
            Interactive island-wide distribution map. Toggle between provincial and administrative district granularity.
          </p>
        </div>

        {/* View toggle button */}
        <div className="inline-flex p-1 bg-[#f3edf7] rounded-xl border border-[#cac4d0]/60 self-start md:self-auto flex-shrink-0">
          <button
            onClick={() => setViewMode('province')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === 'province'
                ? 'bg-white text-[#6750a4] shadow-xs font-bold'
                : 'text-[#49454f] hover:text-[#1d1b20]'
            }`}
          >
            <span>Province-wise (9)</span>
          </button>
          <button
            onClick={() => setViewMode('district')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === 'district'
                ? 'bg-white text-[#6750a4] shadow-xs font-bold'
                : 'text-[#49454f] hover:text-[#1d1b20]'
            }`}
          >
            <span>District-wise (25)</span>
          </button>
        </div>
      </div>

      {/* Main Map + Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#cac4d0]/60">
        {/* Left Column: Interactive SVG Map */}
        <div className="lg:col-span-7 p-6 flex flex-col items-center justify-center bg-[#faf8fd]/50 relative select-none">
          {/* Floating instructions badge */}
          <div className="absolute top-4 left-6 z-10 flex items-center gap-2 text-[11px] text-[#49454f] bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full border border-[#cac4d0]/60 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#6750a4] animate-pulse" />
            <span>Click any {viewMode === 'province' ? 'province' : 'district'} to inspect statistics</span>
          </div>

          {/* SVG Map Container */}
          <div className="w-full max-w-[430px] h-[500px] flex items-center justify-center relative my-2">
            <svg
              viewBox="40 30 320 470"
              className="w-full h-full drop-shadow-sm transition-all"
              style={{ overflow: 'visible' }}
            >
              {/* Oceanic background glow */}
              <defs>
                <filter id="shadow" x="-5%" y="-5%" width="115%" height="115%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#6750a4" floodOpacity="0.15" />
                </filter>
              </defs>

              {/* 9 Provincial Boundary Polygons */}
              <g id="provinces-group">
                {mockProvinceMapData.map((prov) => {
                  const isSelected = selectedProvinceId === prov.id;
                  const isHovered = hoveredEntity === prov.id;
                  const fillColor = getProvinceColor(prov.schoolCount, isSelected, isHovered);

                  return (
                    <g key={prov.id} className="cursor-pointer transition-all duration-150">
                      <path
                        d={prov.path}
                        fill={fillColor}
                        stroke={isSelected ? '#21005d' : '#ffffff'}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                        strokeLinejoin="round"
                        filter="url(#shadow)"
                        opacity={
                          viewMode === 'province'
                            ? 1
                            : isSelected
                            ? 0.95
                            : 0.4
                        }
                        onClick={() => {
                          setSelectedProvinceId(prov.id);
                          if (viewMode === 'district') {
                            const firstDistrict = mockDistrictMapData.find((d) => d.province === prov.province);
                            if (firstDistrict) setSelectedDistrictName(firstDistrict.district);
                          }
                        }}
                        onMouseEnter={() => setHoveredEntity(prov.id)}
                        onMouseLeave={() => setHoveredEntity(null)}
                        className="transition-colors duration-150"
                      />

                      {/* Province Label in Province Mode */}
                      {viewMode === 'province' && (
                        <g
                          transform={`translate(${prov.centroid.x}, ${prov.centroid.y})`}
                          className="pointer-events-none"
                        >
                          <circle
                            r="11"
                            fill={isSelected ? '#ffffff' : '#21005d'}
                            opacity={0.92}
                            stroke={isSelected ? '#6750a4' : '#ffffff'}
                            strokeWidth="1.5"
                          />
                          <text
                            y="3.5"
                            textAnchor="middle"
                            fill={isSelected ? '#6750a4' : '#ffffff'}
                            fontSize="9"
                            fontWeight="bold"
                            fontFamily="Inter, sans-serif"
                          >
                            {prov.schoolCount}
                          </text>
                          <text
                            y="22"
                            textAnchor="middle"
                            fill={isSelected ? '#21005d' : '#1d1b20'}
                            fontSize="10"
                            fontWeight={isSelected ? 'bold' : '600'}
                            fontFamily="Inter, sans-serif"
                            className="bg-white/80"
                          >
                            {prov.province}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* 25 District Pins (Shown in District View or as overlay) */}
              {viewMode === 'district' && (
                <g id="districts-group">
                  {mockDistrictMapData.map((dist) => {
                    const isSelected = selectedDistrictName === dist.district;
                    const isHovered = hoveredEntity === dist.district;
                    const radius = getDistrictRadius(dist.schoolCount);

                    return (
                      <g
                        key={dist.district}
                        transform={`translate(${dist.x}, ${dist.y})`}
                        onClick={() => {
                          setSelectedDistrictName(dist.district);
                          const parentProv = mockProvinceMapData.find((p) => p.province === dist.province);
                          if (parentProv) setSelectedProvinceId(parentProv.id);
                        }}
                        onMouseEnter={() => setHoveredEntity(dist.district)}
                        onMouseLeave={() => setHoveredEntity(null)}
                        className="cursor-pointer group"
                      >
                        {/* Outer pulse circle for selected */}
                        {isSelected && (
                          <circle
                            r={radius + 6}
                            fill="#6750a4"
                            opacity="0.25"
                            className="animate-ping"
                          />
                        )}

                        {/* District marker circle */}
                        <circle
                          r={radius}
                          fill={isSelected ? '#6750a4' : isHovered ? '#7f67be' : '#21005d'}
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="transition-transform group-hover:scale-110 shadow-sm"
                        />

                        {/* School count number */}
                        <text
                          y="3"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="9"
                          fontWeight="bold"
                          fontFamily="Inter, sans-serif"
                          className="pointer-events-none select-none"
                        >
                          {dist.schoolCount}
                        </text>

                        {/* District name label */}
                        <text
                          y={radius + 11}
                          textAnchor="middle"
                          fill={isSelected ? '#6750a4' : '#1d1b20'}
                          fontSize="8.5"
                          fontWeight={isSelected ? 'bold' : '600'}
                          fontFamily="Inter, sans-serif"
                          className="pointer-events-none select-none"
                        >
                          {dist.district}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
          </div>

          {/* Map density legend */}
          <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#cac4d0]/50 text-[11px] text-[#49454f]">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#1d1b20]">School Density:</span>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#6750a4] border border-[#21005d]" />
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#9a82db]" />
                <span>High (10+ schools)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#b69df8]" />
                <span>Medium (5-9)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#eaddff]" />
                <span>Emerging (1-4)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Selected Region Deep Dive & Directory Link */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-white space-y-6">
          <div>
            {/* Header of Detail Panel */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#cac4d0]/60">
              <div>
                <span className="text-[10px] font-bold text-[#6750a4] uppercase tracking-wider block mb-0.5">
                  {viewMode === 'province' ? 'Province Overview' : 'Administrative District Overview'}
                </span>
                <h3 className="text-xl font-bold text-[#1d1b20]">
                  {viewMode === 'province'
                    ? `${selectedProvince.province} Province`
                    : `${selectedDistrict.district} District`}
                </h3>
                <p className="text-xs text-[#49454f]">
                  {viewMode === 'province'
                    ? `Encompasses ${selectedProvince.districts.join(', ')}`
                    : `Located in the ${selectedDistrict.province} Province`}
                </p>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-[#f3edf7] text-[#6750a4] text-xs font-bold flex-shrink-0">
                {viewMode === 'province'
                  ? `${selectedProvince.percentage}% of National`
                  : `${((selectedDistrict.studentCount / totalStudents) * 100).toFixed(1)}% of National`}
              </span>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-3 my-4">
              <div className="p-3.5 bg-[#f7f2fa] rounded-xl border border-[#cac4d0]/60">
                <span className="text-[11px] font-semibold text-[#49454f] block">
                  Registered Schools
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-black text-[#1d1b20]">
                    {viewMode === 'province'
                      ? selectedProvince.schoolCount
                      : selectedDistrict.schoolCount}
                  </span>
                  <span className="text-xs text-[#79747e]">
                    / {totalSchools} total
                  </span>
                </div>
                <div className="w-full bg-[#eaddff] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-[#6750a4] h-full rounded-full"
                    style={{
                      width: `${(
                        ((viewMode === 'province' ? selectedProvince.schoolCount : selectedDistrict.schoolCount) /
                          totalSchools) *
                        100
                      ).toFixed(0)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="p-3.5 bg-[#f7f2fa] rounded-xl border border-[#cac4d0]/60">
                <span className="text-[11px] font-semibold text-[#49454f] block">
                  Active Student Roll
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-black text-[#6750a4]">
                    {(viewMode === 'province'
                      ? selectedProvince.studentCount
                      : selectedDistrict.studentCount
                    ).toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#49454f]">enrolled</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#1d1b20] mt-2 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#386a20]" />
                  <span>
                    {viewMode === 'province'
                      ? `${selectedProvince.attendanceRate}% avg attendance`
                      : `${selectedDistrict.attendanceRate}% avg attendance`}
                  </span>
                </div>
              </div>
            </div>

            {/* Prominent Schools in this Region */}
            <div className="space-y-2 mb-4">
              <span className="text-xs font-bold text-[#1d1b20] block">
                Participating Schools in{' '}
                {viewMode === 'province' ? selectedProvince.province : selectedDistrict.district}:
              </span>
              <div className="space-y-1.5">
                {(viewMode === 'province' ? selectedProvince.topSchools : selectedDistrict.topSchools).map(
                  (sch, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-white border border-[#cac4d0]/70 flex items-center justify-between text-xs hover:border-[#6750a4] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-[#eaddff] text-[#21005d] flex items-center justify-center font-bold text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-[#1d1b20]">{sch}</span>
                      </div>
                      <span className="text-[11px] font-medium text-[#6750a4] px-2 py-0.5 bg-[#f3edf7] rounded">
                        Active
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* District/Province quick switcher selector */}
            <div className="pt-2">
              <label className="text-xs font-semibold text-[#49454f] block mb-1.5">
                Quick Select {viewMode === 'province' ? 'Province' : 'District'}:
              </label>
              <select
                value={viewMode === 'province' ? selectedProvinceId : selectedDistrictName}
                onChange={(e) => {
                  if (viewMode === 'province') {
                    setSelectedProvinceId(e.target.value);
                  } else {
                    setSelectedDistrictName(e.target.value);
                    const parent = mockDistrictMapData.find((d) => d.district === e.target.value);
                    if (parent) {
                      const provObj = mockProvinceMapData.find((p) => p.province === parent.province);
                      if (provObj) setSelectedProvinceId(provObj.id);
                    }
                  }
                }}
                className="w-full text-xs font-medium px-3 py-2 bg-[#f7f2fa] border border-[#cac4d0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6750a4] transition-all"
              >
                {viewMode === 'province'
                  ? mockProvinceMapData.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.province} Province ({p.schoolCount} schools • {p.studentCount.toLocaleString()} students)
                      </option>
                    ))
                  : mockDistrictMapData.map((d) => (
                      <option key={d.district} value={d.district}>
                        {d.district} ({d.province}) — {d.schoolCount} schools • {d.studentCount.toLocaleString()} students
                      </option>
                    ))}
              </select>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#cac4d0]/60 flex flex-col sm:flex-row items-center gap-3">
            <Link
              href={`/schools?search=${encodeURIComponent(
                viewMode === 'province' ? selectedProvince.province : selectedDistrict.district
              )}`}
              className="w-full sm:flex-1 py-2.5 px-4 bg-[#6750a4] hover:bg-[#533f85] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <span>
                View {viewMode === 'province' ? selectedProvince.province : selectedDistrict.district} in Schools Directory
              </span>
              <span>→</span>
            </Link>

            <Link
              href="/schools"
              className="w-full sm:w-auto py-2.5 px-4 bg-[#f3edf7] hover:bg-[#eaddff] text-[#6750a4] rounded-xl text-xs font-semibold flex items-center justify-center transition-colors"
            >
              All Schools
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
