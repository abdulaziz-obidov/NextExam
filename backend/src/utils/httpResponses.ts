import type { Response } from 'express';

export function successResponse<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data });
}

export function successMessageResponse(res: Response, status = 200) {
  return res.status(status).json({ success: true });
}

export function errorResponse(res: Response, message = 'Error', status = 400) {
  return res.status(status).json({ success: false, error: message });
}

export function validationErrorResponse(res: Response, error: unknown) {
  return res.status(400).json({ success: false, error });
}
