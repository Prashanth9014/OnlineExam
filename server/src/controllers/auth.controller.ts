import type { Request, Response, NextFunction } from 'express';
import {
  registerUser,
  loginUser,
  type RegisterInput,
  type LoginInput,
} from '../services/auth.service';

function validateRegisterBody(body: any): RegisterInput {
  const { name, email, password, role } = body;

  if (!name || typeof name !== 'string') {
    throw new Error('Name is required');
  }
  if (!email || typeof email !== 'string') {
    throw new Error('Email is required');
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new Error('Password must be at least 6 characters long');
  }
  if (role && role !== 'admin' && role !== 'candidate') {
    throw new Error('Role must be admin or candidate');
  }

  return { name, email, password, role };
}

function validateLoginBody(body: any): LoginInput {
  const { email, password } = body;

  if (!email || typeof email !== 'string') {
    throw new Error('Email is required');
  }
  if (!password || typeof password !== 'string') {
    throw new Error('Password is required');
  }

  return { email, password };
}

function isValidationOrAuthError(message: string): boolean {
  const known = [
    'Name is required',
    'Email is required',
    'Password is required',
    'Password must be at least 6 characters long',
    'Role must be admin or candidate',
  ];
  return known.includes(message) || message.includes('exists') || message.includes('Invalid email');
}

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const input = validateRegisterBody(req.body);
    const result = await registerUser(input);
    res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error && isValidationOrAuthError(error.message)) {
      const msg = error.message.includes('Invalid email') ? 'Invalid email or password' : error.message;
      res.status(400).json({ message: msg });
      return;
    }
    next(error);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const input = validateLoginBody(req.body);
    const result = await loginUser(input);
    res.status(200).json(result);
  } catch (error) {
    if (error instanceof Error && isValidationOrAuthError(error.message)) {
      const msg = error.message.includes('Invalid email') ? 'Invalid email or password' : error.message;
      res.status(400).json({ message: msg });
      return;
    }
    next(error);
  }
}

export const getMe = async (req: any, res: any) => {
  res.json({
    message: "User authenticated",
    user: req.user
  });
};