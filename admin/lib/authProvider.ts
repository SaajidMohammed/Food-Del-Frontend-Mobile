'use client';

import type { AuthProvider } from '@refinedev/core';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

export const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    try {
      const { data } = await axios.post(`${API_URL}/auth/login`, { email, password });
      const token = data?.token as string | undefined;
      if (!token) {
        return {
          success: false,
          error: { name: 'LoginError', message: 'No token returned' },
        };
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', token);
      }
      return { success: true, redirectTo: '/' };
    } catch {
      return {
        success: false,
        error: { name: 'LoginError', message: 'Invalid email or password' },
      };
    }
  },
  logout: async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    return { success: true, redirectTo: '/login' };
  },
  check: async () => {
    if (typeof window === 'undefined') {
      return { authenticated: false, redirectTo: '/login' };
    }
    const token = localStorage.getItem('token');
    if (token) return { authenticated: true };
    return { authenticated: false, redirectTo: '/login' };
  },
  onError: async (error) => {
    const maybeStatus = (error as unknown as { status?: number })?.status;
    const status = typeof maybeStatus === 'number' ? maybeStatus : undefined;
    if (status === 401) {
      return { logout: true, redirectTo: '/login' };
    }
    return {};
  },
  getIdentity: async () => null,
  getPermissions: async () => null,
};
