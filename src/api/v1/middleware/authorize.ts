import { NextFunction, Request, Response } from 'express';
import { auth } from '../../../config/firebaseConfig';
import { HTTP_STATUS } from '../../../constants/httpConstants';
import { buildErrorResponse } from '../errors/errors';

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    res.status(HTTP_STATUS.UNAUTHORIZED).json(
      buildErrorResponse('Unauthorized: No token provided', 'TOKEN_NOT_FOUND')
    );
    return;
  }

  const token = authorizationHeader.split(' ')[1];

  try {
    const decodedToken = await auth.verifyIdToken(token);
    res.locals.uid = decodedToken.uid;
    res.locals.role = decodedToken.role;
    next();
  } catch {
    res.status(HTTP_STATUS.UNAUTHORIZED).json(
      buildErrorResponse('Unauthorized: Invalid token', 'TOKEN_INVALID')
    );
  }
};