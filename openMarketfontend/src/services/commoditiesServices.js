import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/commodity`;

const getCommodities = async (
  lastCommodityId = null,
  limit = 20
) => {
  try {
    const response = await axios.get(API_URL,{
      params: {
        lastCommodityId,
        limit
      }
  });
    return {
      items: response.data.commodities,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    };
  } catch (error) {
    console.error('Error fetching commodities:', error);
    throw error;
  }
};


const getCommodityById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching commodity:', error);
    throw error;
  }
};

const getCommoditiesByVendor = async (
  vendorId,
  lastCommodityId = null,
  limit = 20
) => {
  try {
    const response = await axios.get(`${API_URL}/vendor/${vendorId}`, {
      params: {
        lastCommodityId,
        limit
      }
    });
    return {
      items: response.data.commodities,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    };
  } catch (error) {
    console.error('Error fetching commodities by vendor:', error);
    throw error;
  }
};

const getCommoditiesByCategory = async (
  categoryId,
  lastCommodityId = null,
  limit = 20
) => {
  try {
    const response = await axios.get(`${API_URL}/category/${categoryId}`, {
      params: {
        lastCommodityId,
        limit
      }
    }
    );
    return {
      items: response.data.commodities,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    };
  } catch (error) {
    console.error('Error fetching commodities by category:', error);
    throw error;
  }
};

const searchCommodities = async(query) => {
  try {
    const response = await axios.get(`${API_URL}/search?q=${query}`)
    return response.data
  } catch(error) {
    console.error('Error fetching commodities by category:', error);
    throw error;
  }
}

const addCommodity = async (commodityData) => {
  try {
    const response = await axios.post(`${API_URL}/addCommodity`, commodityData,
      {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
    );
    return response;
  } catch (error) {
    console.error('Error adding commodity:', error);
    throw error;
  }
};

const updateCommodity = async (id, updatedData) => {
  try {
    const response = await axios.patch(`${API_URL}/upDateCommodity/${id}`, updatedData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error updating commodity:", error);
    throw error;
  }
};

const deleteCommodity = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.error('Error deleting commodity:', error);
    throw error;
  }
};

export default {
  getCommodities, addCommodity, updateCommodity, searchCommodities,
  deleteCommodity, getCommodityById, getCommoditiesByVendor, getCommoditiesByCategory
};