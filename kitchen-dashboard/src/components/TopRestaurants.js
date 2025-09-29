import React, { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import "./TopRestaurants.css"; 

const TopRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [trends, setTrends] = useState({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const perPage = 3; 

 
  const fetchRestaurants = async (page = 1) => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/restaurants?page=${page}&per_page=${perPage}`
      );
      const data = res.data.data || res.data;
      setRestaurants(data);
      setTotalPages(res.data.last_page || 1);

      const trendData = {};
      for (const r of data) {
        const trendRes = await axios.get(
          `http://127.0.0.1:8000/api/restaurants/${r.id}/trends`
        );
        trendData[r.id] = trendRes.data;
      }
      setTrends(trendData);
    } catch (err) {
      console.error("Error fetching restaurants or trends:", err);
    }
  };

  useEffect(() => {
    fetchRestaurants(page);
  }, [page]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Top Restaurants Dashboard</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
        {restaurants.map((r, index) => (
          <div
            key={r.id}
            style={{
              flex: "1 1 30%",
              minWidth: "250px",
              borderRadius: "10px",
              background: "#f4f4f4",
              padding: "20px",
              position: "relative",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <div className={`blink-number`}>{index + 1 + (page - 1) * perPage}</div>

            <h3>{r.name}</h3>
            <p>
              <strong>Revenue:</strong> ${r.revenue || 0}
            </p>

            {trends[r.id] ? (
              <div style={{ marginTop: "15px" }}>
                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={trends[r.id].dailyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${value}`} />
                    <Bar dataKey="revenue" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>

                <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
                  {trends[r.id].dailyRevenue.map((d, idx) => (
                    <li key={idx}>
                      {d.date}: Revenue ${d.revenue}, Orders{" "}
                      {trends[r.id].dailyOrders.find((o) => o.date === d.date)?.count || 0}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>Loading trends...</p>
            )}
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <button
          disabled={page <= 1}
          onClick={() => setPage((prev) => prev - 1)}
          style={{ padding: "8px 16px" }}
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((prev) => prev + 1)}
          style={{ padding: "8px 16px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TopRestaurants;
