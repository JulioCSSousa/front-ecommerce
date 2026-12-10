import axios from 'axios';
import { getUserAuth } from '../storage/AuthenticatorStorage';

const ADMIN_PRODUCTS_URL = 'https://back-ecommerce-wl58.onrender.com/api/admin/products';

function getHeaders() {
  const token = getUserAuth()?.token;

  if (!token) {
    throw new Error('Sessão expirada. Faça login novamente.');
  }

  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

function getErrorMessage(error) {
  return error.response?.data?.message || `Erro na requisição: ${error.response?.status || error.message}`;
}

export async function fetchAdminProducts() {
  try {
    const response = await axios.get(ADMIN_PRODUCTS_URL, { headers: getHeaders() });
    return Array.isArray(response.data) ? response.data : response.data.products;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export async function addAdminProduct(product) {
  try {
    const headers = getHeaders();
    const response = await axios.post(ADMIN_PRODUCTS_URL, product, { headers });
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export async function updateAdminProduct(id, product) {
  try {
    const response = await axios.put(`${ADMIN_PRODUCTS_URL}/${id}`, product, { headers: getHeaders() });
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export async function deactivateAdminProduct(id) {
  try {
    await axios.delete(`${ADMIN_PRODUCTS_URL}/${id}`, { headers: getHeaders() });
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export async function activateAdminProduct(id) {
  try {
    await axios.patch(`${ADMIN_PRODUCTS_URL}/${id}/activate`, undefined, { headers: getHeaders() });
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}
