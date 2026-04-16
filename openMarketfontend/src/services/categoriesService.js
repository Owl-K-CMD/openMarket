import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/category/categories`;

export const getCategories = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

export default {
    getCategories
};