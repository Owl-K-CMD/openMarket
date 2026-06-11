import axios from 'axios'

const API_URL=`${import.meta.env.VITE_API_URL}/api/clients`

const verifyEmail = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/verify-email/${token}`);
    return response.data;
  } catch (error) {
    console.error('Error verifying email:', error);
    throw error;
  }
};

const signUpClient = async (clientData) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, clientData);
    return response.data;
  } catch (error) {
    console.error('Error adding client:', error);
    throw error;
  }
};

const loginClient = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    console.error('Error logging in client:', error);
    throw error;
  }
};

export default { signUpClient, loginClient, verifyEmail };