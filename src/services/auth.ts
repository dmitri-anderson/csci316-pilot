import api from './api';
import type { LoginResponse } from '../types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', credentials);
  return response.data;
}

export async function register(credentials: RegisterCredentials): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/register', credentials);
  return response.data;
}

