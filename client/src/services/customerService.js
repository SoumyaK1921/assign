import api from '../api';

// -------- Customers -------- //
export const getCustomers = () => api.get('/customers');
export const getCustomerById = (id) => api.get(`/customers/${id}`);
export const createCustomer = (data) => api.post('/customers', data);
export const updateCustomer = (id, data) => api.put(`/customers/${id}`, data);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`);

// -------- Addresses -------- //
export const addAddress = (customerId, data) =>
  api.post(`/customers/${customerId}/addresses`, data);

export const deleteAddress = (id) => api.delete(`/addresses/${id}`);