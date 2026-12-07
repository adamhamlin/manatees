export const configuration = {
  game: {
    ignoreNonHumanConstraints: process.env.MANATEES_IGNORE_NON_HUMAN_CONSTRAINTS === 'true',
  },
  server: {
    protocol: 'http',
    hostname: 'localhost',
    listenHost: '0.0.0.0',
    frontendOrigin: new URL(requiredEnvVar('MANATEES_APP_URL')).origin,
    port: 3456,
    webSocket: {
      maxPayloadSizeBytes: 10 * 1024,
    },
  },
  auth: {
    credentialName: process.env.MANATEES_CREDENTIAL_NAME || 'MANATEES_USER_SESSION_TOKEN',
    secret: requiredEnvVar('MANATEES_AUTH_SECRET'),
    allowDevLogins: process.env.MANATEES_ALLOW_DEV_LOGINS === 'true',
    identityProviders: {
      google: {
        clientId: requiredEnvVar('GOOGLE_CLIENT_ID'),
        clientSecret: requiredEnvVar('GOOGLE_CLIENT_SECRET'),
        redirectUri: new URL('/auth/google/callback', requiredEnvVar('MANATEES_API_URL')).href,
      },
    },
  },
};

function requiredEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Expected condition to be truthy: ${name} must be set in environment`);
  }
  return value;
}
