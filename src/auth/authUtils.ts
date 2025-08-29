// SECURITY: Authentication utility functions
// In production, these would integrate with proper auth providers (OAuth2, JWT, etc.)

export const setAuthStatus = (isAuthenticated: boolean): void => {
  if (isAuthenticated) {
    localStorage.setItem('isAuthenticated', 'true');
  } else {
    localStorage.removeItem('isAuthenticated');
  }
};

export const getAuthStatus = (): boolean => {
  return localStorage.getItem('isAuthenticated') === 'true';
};

export const clearAuthStatus = (): void => {
  localStorage.removeItem('isAuthenticated');
};
