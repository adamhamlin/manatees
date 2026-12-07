export const environment = {
  apiUrl: import.meta.env.VITE_MANATEES_API_URL?.replace(/\/+$/, ''),
  allowDevLogins: import.meta.env.VITE_MANATEES_ALLOW_DEV_LOGINS === 'true',
  ignoreNonHumanConstraints: import.meta.env.VITE_MANATEES_IGNORE_NON_HUMAN_CONSTRAINTS === 'true',
};
