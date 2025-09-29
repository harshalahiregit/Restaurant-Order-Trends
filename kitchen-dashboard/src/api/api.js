import axios from "axios";
const API_BASE = "http://127.0.0.1:8000/api";


export const getOrders = async () => {
  const res = await axios.get(`${API_BASE}/orders`);
  return res.data;
};



//Fetch all restaurants 
export const getRestaurants = async (params = {}) => {
  const res = await axios.get(`${API_BASE}/restaurants`, { params });
  return res.data;
};

//Fetch analytics for a restaurant
export const getRestaurantAnalytics = async (id, start, end) => {
  const res = await axios.get(`${API_BASE}/restaurants/${id}/analytics`, {
    params: { start, end },
  });
  return res.data;
};

//Fetch top restaurants
export const getTopRestaurants = async (metric, start, end) => {
  const res = await axios.get(`${API_BASE}/top-restaurants`, {
    params: { metric, start, end },
  });
  return res.data;
};
