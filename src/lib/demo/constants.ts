export const DEMO_EMAIL = "demo@flowreach.app";
export const DEMO_PASSWORD = "demo1234";

export function isDemoCredentials(email: string, password: string): boolean {
  return (
    email.toLowerCase().trim() === DEMO_EMAIL && password === DEMO_PASSWORD
  );
}
