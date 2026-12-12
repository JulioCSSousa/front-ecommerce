const KEY_STORAGE = 'AUTH';

const setUserAuth = (data:any) => {
  localStorage.setItem(KEY_STORAGE, JSON.stringify(data));
};

const getUserAuth = () => {
  const item = localStorage.getItem(KEY_STORAGE);
  if (item && item !== '') {
    return JSON.parse(item);
  }
  return null;
};

const getAuthToken = (auth:any = getUserAuth()) => {
  if (!auth) return null;

  const token =
    auth.token ||
    auth.accessToken ||
    auth.jwt ||
    auth.user?.token ||
    auth.user?.accessToken ||
    auth.user?.jwt;

  return typeof token === 'string' && token.trim() ? token.trim() : null;
};

const removeUserAuth = () => {
  localStorage.removeItem(KEY_STORAGE);
};

const decodeTokenPayload = (token:string) => {
  try {
    const payload = token.split('.')[1];
    const normalizedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decodedPayload = decodeURIComponent(
      Array.from(atob(normalizedPayload))
        .map((character) => `%${character.charCodeAt(0).toString(16).padStart(2, '0')}`)
        .join('')
    );

    return JSON.parse(decodedPayload);
  } catch {
    return null;
  }
};

const isAdminUser = (auth:any) => {
  if (!auth) return false;

  const tokenPayload = getAuthToken(auth) ? decodeTokenPayload(getAuthToken(auth)) : null;
  const user = auth.user || auth.account || auth;
  const roles = [
    auth.role,
    auth.roles,
    auth.userRole,
    auth.isAdmin,
    user.role,
    user.roles,
    user.userRole,
    user.isAdmin,
    tokenPayload?.role,
    tokenPayload?.roles,
    tokenPayload?.userRole,
    tokenPayload?.isAdmin,
    tokenPayload?.[
      'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
    ],
  ].flat().filter(Boolean);

  return roles.some((role) => {
    if (typeof role === 'boolean') return role;
    return String(role).toLocaleLowerCase('pt-BR') === 'admin';
  });
};

export { setUserAuth, getUserAuth, getAuthToken, removeUserAuth, isAdminUser };
