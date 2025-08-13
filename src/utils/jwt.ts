export const decodeJwtExp = (jwt: string): number | undefined => {
  try {
    const [, payload] = jwt.split('.');
    const json = JSON.parse(
      atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    );
    return typeof json.exp === 'number' ? json.exp : undefined; // seconds
  } catch {
    return undefined;
  }
};
