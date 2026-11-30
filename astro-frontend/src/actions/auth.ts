'use server';

import { cookies } from 'next/headers';
import { z } from 'zod';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function loginAction(prevState: any, formData: FormData) {
  const data = Object.fromEntries(formData);
  const parsed = loginSchema.safeParse(data);

  if (!parsed.success) {
    return {
      message: 'Invalid input data',
      error: parsed.error.issues[0].message,
    };
  }

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
    });

    const json = await res.json();

    if (!res.ok) {
      return { message: json.message || 'Login failed', error: true };
    }

    // Set cookie
    (await cookies()).set('token', json.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: '/',
    });

    return { success: true, user: json };
  } catch (error) {
    console.error('Login error:', error);
    return { message: 'Failed to connect to server', error: true };
  }
}

export async function registerAction(prevState: any, formData: FormData) {
  const data = Object.fromEntries(formData);
  const parsed = registerSchema.safeParse(data);

  if (!parsed.success) {
    return {
      message: 'Invalid input data',
      error: parsed.error.issues[0].message,
    };
  }

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
    });

    const json = await res.json();

    if (!res.ok) {
      return { message: json.message || 'Registration failed', error: true };
    }

    // Set cookie
    (await cookies()).set('token', json.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: '/',
    });

    return { success: true, user: json };
  } catch (error) {
    console.error('Register error:', error);
    return { message: 'Failed to connect to server', error: true };
  }
}

export async function logoutAction() {
  (await cookies()).delete('token');
}

export async function getUserAction() {
  const token = (await cookies()).get('token')?.value;

  if (!token) return null;

  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (error) {
    return null;
  }
}

export async function getUserInteractionsAction() {
  const token = (await cookies()).get('token')?.value;

  if (!token) return [];

  try {
    const res = await fetch(`${API_URL}/ai`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store', // ensures we get fresh interactions
    });

    if (!res.ok) return [];

    return await res.json();
  } catch (error) {
    console.error('Failed to fetch interactions:', error);
    return [];
  }
}
