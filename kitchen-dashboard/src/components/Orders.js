import React, { useEffect, useState } from "react";
import { getRestaurants } from "../api/api.js";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
         LineChart, Line, ResponsiveContainer, Legend } from "recharts";
import "./Orders.css"; 

const Orders = () => {
  const [restaurants, setRestaurants] = useState({});
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState("all");
  const [topRestaurants, setTopRestaurants] = useState([]);
  const [peakHours, setPeakHours] = useState([]);

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getRestaurants();
        setRestaurants(data);

        if (data.data?.length > 0) setSelectedRestaurant(data.data[0].id);

        const allOrders = [];
        data.data?.forEach((r) => {
          if (!r.orders || r.orders.length === 0) {
            const mock = Array.from({ length: Math.floor(Math.random() * 5) + 3 }, (_, i) => ({
              id: i + 1,
              created_at: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
              total_amount: Math.floor(Math.random() * 500) + 100,
            }));
            r.orders = mock;
          }
          r.orders.forEach((o) => allOrders.push({ ...o, restaurant_id: r.id, restaurant_name: r.name }));
        });

        setOrders(allOrders);
        setFilteredOrders(allOrders);
      } catch (err) {
        console.error("Error fetching restaurants", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedRestaurant === "all") setFilteredOrders(orders);
    else setFilteredOrders(orders.filter((o) => o.restaurant_id === parseInt(selectedRestaurant)));
  }, [selectedRestaurant, orders]);

  useEffect(() => {
    const top = restaurants.data?.map((r) => {
      const revenue = filteredOrders
        .filter((o) => o.restaurant_id === r.id)
        .reduce((sum, o) => sum + o.total_amount, 0);
      return { name: r.name, revenue };
    }).sort((a, b) => b.revenue - a.revenue)
      .slice(0, 3) || [];
    setTopRestaurants(top);

    const hoursData = {};
    filteredOrders.forEach((o) => {
      const dateStr = new Date(o.created_at).toISOString().split("T")[0];
      const hour = new Date(o.created_at).getHours();
      if (!hoursData[dateStr]) hoursData[dateStr] = {};
      if (!hoursData[dateStr][hour]) hoursData[dateStr][hour] = 0;
      hoursData[dateStr][hour] += 1;
    });
    const peak = Object.entries(hoursData).map(([date, h]) => {
      const peakHour = Object.entries(h).reduce((a, b) => (b[1] > a[1] ? b : a));
      return { date, peakHour: peakHour[0], orders: peakHour[1] };
    });
    setPeakHours(peak);
  }, [filteredOrders, restaurants]);

  const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.total_amount, 0);
  const totalOrders = filteredOrders.length;
  const averageOrder = totalOrders ? (totalRevenue / totalOrders).toFixed(2) : 0;

  const ordersPerRestaurant = restaurants.data?.map((r) => ({
    name: r.name,
    orders: filteredOrders.filter((o) => o.restaurant_id === r.id).length,
  })) || [];

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  }).reverse();

  const revenueData = last7Days.map((dateStr) => ({
    date: dateStr,
    revenue: filteredOrders
      .filter((o) => o.created_at.startsWith(dateStr))
      .reduce((sum, o) => sum + o.total_amount, 0),
  }));

  return (
    <div className="orders-page">
      <h1>📊 Orders Dashboard</h1>

      <div className="mb-10 flex justify-center">
        <select
          value={selectedRestaurant}
          onChange={(e) => setSelectedRestaurant(e.target.value)}
          className="restaurant-select"
        >
          <option value="all">All Restaurants</option>
          {restaurants.data?.map((r) => (
            <option key={r.id} value={r.id}>{r.name}</option>
          ))}
        </select>
      </div>

      <div className="summary-cards">
        <div className="summary-card bg-blue">
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue}</p>
        </div>
        <div className="summary-card bg-green">
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>
        <div className="summary-card bg-purple">
          <h3>Average Order Value</h3>
          <p>₹{averageOrder}</p>
        </div>
      </div>

      <h2>📈 Analytics Charts</h2>
      <div className="charts-section">
        <div className="chart-card">
          <h3>Orders per Restaurant</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ordersPerRestaurant}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="orders" fill="#4f46e5" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Revenue Last 7 Days</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <h2>🏆 Top 3 Restaurants</h2>
      <div className="top-restaurants">
        {topRestaurants.map((r, idx) => (
          <div key={idx} className="top-restaurant-card">
            <h3>{r.name}</h3>
            <p>₹{r.revenue}</p>
          </div>
        ))}
      </div>

      <h2>⏱️ Peak Order Hours per Day</h2>
      <div className="peak-hours-card">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={peakHours}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip formatter={(v) => [`${v} orders`, "Orders"]} />
            <Bar dataKey="orders" fill="#f59e0b" radius={[5,5,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Orders;
