import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { FaHome, FaUtensils, FaChartBar, FaStar, FaCog } from "react-icons/fa";
import Restaurants from "./components/Restaurants";
import Orders from "./components/Orders";
import RestaurantTrends from "./components/RestaurantTrends";
import TopRestaurants from "./components/TopRestaurants";
import Settings from "./components/Settings";
import TrendsPage from "./components/TrendsPage";
import Home from "./components/Home";
import axios from "axios";
import "./App.css";

const Sidebar = ({ restaurants, collapsed, toggleSidebar }) => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Restaurants", path: "/restaurants", icon: <FaUtensils /> },
    { name: "Orders", path: "/orders", icon: <FaChartBar /> },
    { name: "Restaurant Trends", path: "/trends", icon: <FaChartBar /> },
    { name: "Top Restaurants", path: "/top-restaurants", icon: <FaStar /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  return (
    <nav className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-title">{collapsed ? "K" : "Kitchen Spurse"}</h2>
        <button className="collapse-btn" onClick={toggleSidebar}>
          {collapsed ? "▶" : "◀"}
        </button>
      </div>
      <ul className="sidebar-links">
        {links.map((link) => (
          <li
            key={link.name}
            className={location.pathname === link.path ? "active" : ""}
          >
            <Link to={link.path}>
              <span className="icon">{link.icon}</span>
              {!collapsed && <span className="link-text">{link.name}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

function App() {
  const [restaurants, setRestaurants] = useState({});
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  // Fetch restaurants for dropdown
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/restaurants");
        setRestaurants(res.data);
        if (res.data.data?.length > 0) setSelectedRestaurant(res.data.data[0].id);
      } catch (err) {
        console.error("Error fetching restaurants:", err);
      }
    };
    fetchRestaurants();
  }, []);

  const toggleSidebar = () => setCollapsed(!collapsed);

  return (
    <Router>
      <div className="app-container">
        <Sidebar restaurants={restaurants} collapsed={collapsed} toggleSidebar={toggleSidebar} />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/orders" element={<Orders />} />

            <Route
              path="/trends"
              element={
                <>
                  <h1>Restaurant Trends</h1>
                  <label>Select Restaurant: </label>
                  <select
                    value={selectedRestaurant || ""}
                    onChange={(e) => setSelectedRestaurant(e.target.value)}
                  >
                    {restaurants.data?.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>

                  {selectedRestaurant && (
                    <RestaurantTrends restaurantId={selectedRestaurant} />
                  )}
                </>
              }
            />

            <Route path="/top-restaurants" element={<TopRestaurants />} />
            <Route path="/trendss" element={<TrendsPage />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
