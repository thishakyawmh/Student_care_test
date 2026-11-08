import { Router, Request, Response } from 'express';
import { ApiResponse, School } from '@student-care/shared-types';

export const schoolRouter: Router = Router();

const mockSchool: School = {
  id: 'sch_01',
  name: 'Oakridge Demonstration Academy',
  code: 'ODA-001',
  address: '123 Education Boulevard',
  city: 'Metro City',
  state: 'CA',
  phone: '+1 (555) 019-2834',
  principalName: 'Dr. Evelyn Reed',
  activeAcademicYear: '2026-2027',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

schoolRouter.get('/', (_req: Request, res: Response) => {
  const response: ApiResponse<School[]> = {
    success: true,
    data: [mockSchool],
  };
  res.json(response);
});

schoolRouter.get('/:id', (req: Request, res: Response) => {
  if (req.params.id !== mockSchool.id) {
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

