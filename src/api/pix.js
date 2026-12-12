const API_URL = 'https://back-ecommerce-wl58.onrender.com/api';

async function getErrorMessage(response) {
  const data = await response.json().catch(() => null);
  return data?.message || data?.error || `Erro na requisição: ${response.status}`;
}

function getToken(data) {
  const token =
    data?.token ||
    data?.accessToken ||
    data?.access_token ||
    data?.data?.token ||
    data?.data?.accessToken ||
    data?.data?.access_token;

  if (!token || typeof token !== 'string') {
    throw new Error('A API EFI não retornou um token válido.');
  }

  return token;
}

export async function getEfiToken() {
  const response = await fetch(`${API_URL}/efi/token`);

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return getToken(await response.json());
}

export async function createPixCharge(charge) {
  const response = await fetch(`${API_URL}/pix/create-charge`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(charge),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
}

export function getPixLocationId(charge) {
  const location =
    charge?.loc ||
    charge?.location ||
    charge?.data?.loc ||
    charge?.data?.location ||
    charge?.data?.locationId;

  const locationId =
    typeof location === 'object'
      ? location.id || location.loc || location.locationId
      : location;

  if (locationId !== undefined && locationId !== null && locationId !== '') {
    return locationId;
  }

  const pixCode =
    charge?.pixCopiaECola ||
    charge?.pixCopiaEcola ||
    charge?.qrcode ||
    charge?.data?.pixCopiaECola ||
    charge?.data?.pixCopiaEcola ||
    charge?.data?.qrcode;

  const match = typeof pixCode === 'string'
    ? pixCode.match(/(?:loc(?:ation)?(?:Id)?[=:/])(\d+)/i)
    : null;

  if (match) {
    return match[1];
  }

  throw new Error('A cobrança Pix não retornou o identificador da localização.');
}

export async function generatePixQrCode(token, loc) {
  const response = await fetch(`${API_URL}/pix/qrcode`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ loc }),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
}
