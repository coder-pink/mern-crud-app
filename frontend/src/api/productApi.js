import axios from 'axios';


const API = 'http://localhost:5000/api/products';

export const getAllProducts = async () => {
  try {
    const response = await axios.get(API);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createProduct = async (data) => {
  try {
    const response = await axios.post(API, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateProduct = async (id, data) => {
  try {
    const response = await axios.put(`${API}/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(`${API}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
