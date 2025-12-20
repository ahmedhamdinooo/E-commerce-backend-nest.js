import { Request } from 'express';
import { JwtPayload } from './auth.guard';

export interface AuthRequest extends Request {
  user: JwtPayload;
}
