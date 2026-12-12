const URL = 'https://back-ecommerce-wl58.onrender.com/api/accounts/';

async function getErrorMessage(response) {
  const data = await response.json().catch(() => null);
  return data?.message || data?.error || `Erro na requisição: ${response.status}`;
}

export async function login(params) {
  const response = await fetch(`${URL}login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(params)
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  const data = await response.json();
  const token = data.token || data.accessToken || data.jwt ||
    data.user?.token || data.user?.accessToken || data.user?.jwt;

  if (!token) {
    throw new Error('A API não retornou um token de autenticação.');
  }

  return { ...data, token };
}

export async function register(params) {
  const response = await fetch(`${URL}register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'omit',
    body: JSON.stringify(params)
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }
}
