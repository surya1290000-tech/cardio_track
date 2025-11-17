import axios from 'axios';

// Base URL for your backend (update to deployed URL, e.g., Heroku)
const API_BASE_URL = 'http://localhost:5000';  // Change to production URL

// Function to fetch history data
export const fetchHistory = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/history`);
    return response.data;  // Returns array of data rows
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Add more functions as needed, e.g., for login or sending data
// export const loginUser = async (credentials) => { ... };