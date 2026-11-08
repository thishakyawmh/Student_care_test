export type NoticePriority = 'NORMAL' | 'IMPORTANT' | 'EMERGENCY';

export interface SchoolNotice {
  id: string;
  schoolId: string;
  title: string;
  content: string;
  priority: NoticePriority;
  targetAudience: 'ALL' | 'PARENTS' | 'TEACHERS' | 'GRADE_SPECIFIC';
  targetGrade?: string;
  publishedAt: string;
  publishedBy: string;
  requiresAcknowledgement?: boolean;
}

