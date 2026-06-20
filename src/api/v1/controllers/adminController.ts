import { Request, Response } from 'express';
import { auth } from '../../../config/firebaseConfig';
import { HTTP_STATUS } from '../../../constants/httpConstants';

export const setCustomClaims = async (req: Request, res: Response): Promise<void> => {
  const { uid, role } = req.body;

  await auth.setCustomUserClaims(uid, { role });

  res.status(HTTP_STATUS.OK).json({
    message: 'Custom claims set successfully',
    data: { uid, role },
  });
};