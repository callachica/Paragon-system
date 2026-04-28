const JSON_HEADERS = { 'Content-Type': 'application/json' };

export async function loginHeadAdmin(payload) {
  const response = await fetch('/api/head-admin/profile/login', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Head admin login failed');
  return response.json();
}

export async function loginWithGoogle(googleAccessToken) {
  const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${googleAccessToken}` },
  });
  if (!userInfoResponse.ok) throw new Error('Unable to fetch Google user info');

  const googleUser = await userInfoResponse.json();

  const appResponse = await fetch('/api/head-admin/users/login', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({ googleUser }),
  });

  if (!appResponse.ok) throw new Error('App Google login failed');
  return appResponse.json();
}

export async function getProtectedData(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('Protected endpoint failed');
  return response.json();
}
