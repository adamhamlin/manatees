export const environment = {
  apiUrl: import.meta.env.VITE_MANATEES_API_URL?.replace(/\/+$/, ''),
  allowDevLogins: import.meta.env.VITE_MANATEES_ALLOW_DEV_LOGINS === 'true',
};
