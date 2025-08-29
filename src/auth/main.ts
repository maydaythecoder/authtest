// SECURITY: Authentication state management
// In production, this would be replaced with proper session management
let _isAuthenticated = false;

export const isAuthenticated = () => _isAuthenticated;
export const setAuthenticated = (value: boolean) => {
  _isAuthenticated = value;
};