/**
 * Authentication Utility
 * 
 * PRODUCTION NOTES:
 * - Replace localStorage with HttpOnly cookies
 * - Use secure authentication provider (Auth0, Clerk, Firebase)
 * - Implement refresh token rotation
 * - Add CSRF protection
 * - Use secure transport (HTTPS only)
 * - Implement proper session management
 */

import axios from 'axios';

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const TOKEN_KEY = 'stampaper_token';
const USER_KEY = 'stampaper_user';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'vendor';
  status: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

/**
 * Sign up a new user
 * PRODUCTION: Add email verification, CAPTCHA, rate limiting
 */
export async function signup(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'customer' | 'vendor';
}): Promise<AuthResponse> {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/signup`, data);
    const { token, user } = response.data;
    
    // PRODUCTION: Don't store tokens in localStorage
    // Use HttpOnly cookies set by server instead
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    
    return { token, user };
  } catch (error: any) {
    throw new Error(error.response?.data?.error || 'Signup failed');
  }
}

/**
 * Log in existing user
 * PRODUCTION: Add rate limiting, CAPTCHA after failed attempts
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password
    });
    const { token, user } = response.data;
    
    // PRODUCTION: Use HttpOnly cookies
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    
    return { token, user };
  } catch (error: any) {
    throw new Error(error.response?.data?.error || 'Login failed');
  }
}

/**
 * Log out current user
 * PRODUCTION: Invalidate server-side session, clear HttpOnly cookies
 */
export async function logout(): Promise<void> {
  try {
    const token = getToken();
    if (token) {
      await axios.post(
        `${API_BASE_URL}/auth/logout`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
    }
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

/**
 * Get current user from server
 * PRODUCTION: This validates session on server
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const token = getToken();
    if (!token) return null;
    
    const response = await axios.get(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    const user = response.data.user;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  } catch (error) {
    // Token invalid or expired
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

/**
 * Get stored token
 * PRODUCTION: Read from HttpOnly cookie via server-side session validation
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get stored user
 * PRODUCTION: Always validate with server, don't trust client storage
 */
export function getStoredUser(): User | null {
  const userStr = localStorage.getItem(USER_KEY);
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!getToken();
}

/**
 * Check if user has specific role
 */
export function hasRole(role: 'customer' | 'vendor'): boolean {
  const user = getStoredUser();
  return user?.role === role;
}