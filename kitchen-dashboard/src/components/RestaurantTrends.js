import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";

const RestaurantTrends = ({ restaurantId }) => {
  const [dailyOrders, setDailyOrders] = useState([]);
  const [dailyRevenue, setDailyRevenue] = useState([]);
  const [averageOrderValue, setAverageOrderValue] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!restaurantId) return;

    const fetchTrends = async () => {
      try {
        const res = await axios.get(
          `http://127.0.0.1:8000/api/restaurants/${restaurantId}/trends`
        );
        setDailyOrders(res.data.dailyOrders);
        setDailyRevenue(res.data.dailyRevenue);
        setAverageOrderValue(res.data.averageOrderValue);
      } catch (error) {
        console.error("Error fetching trends:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrends();
  }, [restaurantId]);

  if (loading) return <p>Loading trends...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Restaurant Trends</h2>

      <h3>Daily Orders</h3>
      <BarChart width={700} height={300} data={dailyOrders}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>

      <h3>Daily Revenue</h3>
      <LineChart width={700} height={300} data={dailyRevenue}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="revenue" stroke="#82ca9d" />
      </LineChart>

      <h3>Average Order Value</h3>
      <LineChart width={700} height={300} data={averageOrderValue}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="avgValue" stroke="#ffc658" />
      </LineChart>
    </div>
  );
};

export default RestaurantTrends;
