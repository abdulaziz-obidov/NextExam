export type UserRole = 'ADMIN' | 'STUDENT';

export interface StoredUser {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

function isUserRole(value: unknown): value is UserRole {
  return value === 'ADMIN' || value === 'STUDENT';
}

function isStoredUser(value: unknown): value is StoredUser {
  if (!value || typeof value !== 'object') return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.username === 'string' &&
    typeof candidate.email === 'string' &&
    isUserRole(candidate.role)
  );
}

export function getAccessToken() {
  return localStorage.getItem('accessToken') || localStorage.getItem('token');
}

export function setAccessToken(token: string) {
  localStorage.setItem('accessToken', token);
  localStorage.removeItem('token');
}

export function getStoredUser() {
  const rawUser = localStorage.getItem('user');
  if (!rawUser) return null;

  try {
    const parsed = JSON.parse(rawUser) as unknown;
    return isStoredUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
