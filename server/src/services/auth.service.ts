import { User, type IUser, type UserRole } from '../models/User';
import { hashPassword, comparePassword } from '../utils/password';
import { signToken } from '../utils/jwt';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    createdAt: Date;
  };
  token: string;
}

export async function registerUser(input: RegisterInput): Promise<AuthResponse> {
  const { name, email, password, role = 'candidate' } = input;

  const existing = await User.findOne({ email: email.toLowerCase() }).exec();
  if (existing) {
    throw new Error('User with this email already exists');
  }

  const hashedPassword = await hashPassword(password);

  const userDoc: IUser = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role,
  });

  const token = signToken({ userId: userDoc.id, role: userDoc.role });

  return {
    user: {
      id: userDoc.id,
      name: userDoc.name,
      email: userDoc.email,
      role: userDoc.role,
      createdAt: userDoc.createdAt,
    },
    token,
  };
}

export async function loginUser(input: LoginInput): Promise<AuthResponse> {
  const { email, password } = input;

  const userDoc = await User.findOne({ email: email.toLowerCase() }).exec();
  if (!userDoc) {
    throw new Error('Invalid email or password');
  }

  const isMatch = await comparePassword(password, userDoc.password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  const token = signToken({ userId: userDoc.id, role: userDoc.role });

  return {
    user: {
      id: userDoc.id,
      name: userDoc.name,
      email: userDoc.email,
      role: userDoc.role,
      createdAt: userDoc.createdAt,
    },
    token,
  };
}

