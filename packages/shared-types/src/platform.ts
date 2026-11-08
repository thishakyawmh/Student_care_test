export interface ProvinceDistribution {
  province: string;
  schoolCount: number;
  schoolsCount?: number;
  studentCount: number;
  percentage: number;
  barWidthPct?: number;
}

export interface DistrictDistribution {
  district: string;
  province: string;
  schoolCount: number;
  studentCount: number;
  attendanceRate: number;
  topSchools: string[];
  x: number;
  y: number;
}

export interface PlatformKPIs {
  totalSchools: number;
  activeSchools: number;
  pendingSchools: number;
  suspendedSchools: number;
  totalStudents: number;
  activeStudents: number;
  totalParents: number;
  linkedParentsPercentage: number;
  averageAttendanceToday: number;
  activePercentage?: number;
  needAttention?: number;
}

export interface PlatformAlert {
  id: string;
  title: string;
  description: string;
  subtitle?: string;
  schoolName?: string;
  severity: 'warning' | 'critical' | 'info' | 'WARNING' | 'ERROR' | 'INFO';
  timestamp: string;
  createdAt?: string;
  actionLabel?: string;
  actionHref?: string;
  type?: 'IMPORT_REVIEW' | 'DELIVERY_DELAY' | 'ACCESS_REQUEST';
}

export interface RecentActivityItem {
  id: string;
  actorName: string;
  actorRole: string;
  description: string;
  target: string;
  targetId?: string;
  action?: string;
  type?: string;
  status?: 'SUCCESS' | 'PENDING' | 'FAILED';
  timestamp: string;
}

export interface RegisterSchoolDTO {
  schoolName: string;
  schoolId: string;
  district: string;
  schoolType: string;
  educationLevels: {
    primary: boolean;
    secondary: boolean;
    tertiary: boolean;
  };
  dataIngestionMethod: 'CONNECT_EXISTING' | 'IMPORT_CSV';
  adminFullName: string;
  adminEmail: string;
  adminMobile: string;
  adminPosition: string;
}
