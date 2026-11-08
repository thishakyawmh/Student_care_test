import { Router, Request, Response } from 'express';
import { ApiResponse, School } from '@student-care/shared-types';

export const schoolRouter: Router = Router();

const mockSchool: School = {
  id: 'SC-SCH-001',
  code: 'COL-ANANDA-01',
  name: 'Ananda College',
  type: 'Public',
  category: 'National School (Boys)',
  province: 'Western',
  district: 'Colombo',
  zone: 'Colombo Central',
  division: 'Maradana',
  address: 'Kottawa Road, Colombo 10, Western Province',
  contactEmail: 'info@anandacollege.edu.lk',
  contactPhone: '+94 11 269 5503',
  principalName: 'Mr. Lal Dissanayake',
  status: 'Active',
  totalStudents: 3450,
  totalTeachers: 142,
  totalClassrooms: 78,
  createdAt: '2025-01-15T08:00:00Z',
  updatedAt: '2026-02-10T11:20:00Z',
};

schoolRouter.get('/', (_req: Request, res: Response) => {
  const response: ApiResponse<School[]> = {
    success: true,
    data: [mockSchool],
  };
  res.json(response);
});

schoolRouter.get('/:id', (req: Request, res: Response) => {
  if (req.params.id !== mockSchool.id && req.params.id !== 'sch_01') {
    const errorResponse: ApiResponse<null> = {
      success: false,
      error: {
        code: 'SCHOOL_NOT_FOUND',
        message: `School with id ${req.params.id} was not found`,
      },
    };
    res.status(404).json(errorResponse);
    return;
  }

  const response: ApiResponse<School> = {
    success: true,
    data: mockSchool,
  };
  res.json(response);
});
