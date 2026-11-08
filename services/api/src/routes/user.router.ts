import { Router, Request, Response } from 'express';
import { ApiResponse, User } from '@student-care/shared-types';

export const userRouter: Router = Router();

// Placeholder in-memory mock data for initial MVP validation
const mockUsers: User[] = [
  {
    id: 'usr_01',
    email: 'admin@studentcare.local',
    firstName: 'Sarah',
    lastName: 'Connor',
    role: 'ADMIN',
    schoolId: 'sch_01',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'usr_02',
    email: 'teacher@studentcare.local',
    firstName: 'John',
    lastName: 'Keating',
    role: 'TEACHER',
    schoolId: 'sch_01',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

userRouter.get('/', (_req: Request, res: Response) => {
  const response: ApiResponse<User[]> = {
    success: true,
    data: mockUsers,
    meta: {
      page: 1,
      pageSize: 10,
      totalItems: mockUsers.length,
      totalPages: 1,
    },
  };
  res.json(response);
});

userRouter.get('/:id', (req: Request, res: Response) => {
  const user = mockUsers.find((u) => u.id === req.params.id);
  if (!user) {
    const errorResponse: ApiResponse<null> = {
      success: false,
      error: {
        code: 'USER_NOT_FOUND',
        message: `User with id ${req.params.id} was not found`,
      },
    };
    res.status(404).json(errorResponse);
    return;
  }

  const response: ApiResponse<User> = {
    success: true,
    data: user,
  };
  res.json(response);
});

