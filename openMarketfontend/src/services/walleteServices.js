import axios from 'axios'

const API_URL_WALLET = `${import.meta.env.VITE_API_URL}/api/vendorWallet`

const deleteTransaction = async (transactionId) => {
  try {
    const res = await axios.delete(`${API_URL_WALLET}/transaction/${transactionId}`);
    return res.data;
  } catch (err) {
    console.error('Error deleting transaction', err);
    throw err;
  }
};

export default { deleteTransaction }