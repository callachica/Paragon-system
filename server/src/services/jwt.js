export function signSessionToken(user) {
  const payload = `${user.id}:${user.role}:${Date.now()}`;
  return Buffer.from(payload).toString('base64url');
}
