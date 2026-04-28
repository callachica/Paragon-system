const fakeUsers = [
  { id: 1, email: 'headadmin@example.com', password: 'secret', role: 'HeadAdmin', status: 'Active' },
  { id: 2, email: 'admin@example.com', role: 'Admin', status: 'PendingValidation' },
  { id: 3, email: 'manager@example.com', role: 'Manager', status: 'PendingValidation' },
];

export async function findHeadAdminByCredentials(email, password) {
  return fakeUsers.find((user) => user.role === 'HeadAdmin' && user.email === email && user.password === password) || null;
}

export async function findUserByEmail(email) {
  return fakeUsers.find((user) => user.email === email) || null;
}

export async function markUserActive(id) {
  const user = fakeUsers.find((u) => u.id === id);
  if (!user) return null;
  user.status = 'Active';
  return user;
}
