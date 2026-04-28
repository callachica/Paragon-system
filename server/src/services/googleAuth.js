export async function verifyGoogleTokenAndGetUser(googleUser) {
  if (!googleUser?.email_verified || !googleUser?.email) {
    throw new Error('Invalid Google user data');
  }

  return {
    email: googleUser.email,
    name: googleUser.name || googleUser.email,
    sub: googleUser.sub,
  };
}
