import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/vendor`;

const verifyEmail = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/verify-email/${token}`);
    return response.data;
  } catch (error) {
    console.error('Error verifying email:', error);
    throw error;
  }
};
const getVendors = async (lastVendorId = null, limit = 20) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        lastVendorId,
        limit
      }
    });
    return {
      items: response.data.vendors,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    };
  } catch (error) {
    console.error('Error fetching vendors:', error);
    throw error;
  }
};

const addVendor = async (vendorData) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, vendorData);
    return response.data;
  } catch (error) {
    console.error('Error adding vendor:', error);
    throw error;
  }
};

const loginVendor = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    console.error('Error logging in vendor:', error);
    throw error;
  }
};

const deleteVendor = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.error('Error deleting vendor:', error);
    throw error;
  }
};

const getVendorById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor:', error);
    throw error;
  }
};

export default { getVendors, addVendor, deleteVendor, getVendorById, loginVendor, verifyEmail };  