import React, { useEffect, useState } from "react";

const TrendsPage = () => {
  const [restaurants, setRestaurants] = useState({});
  const [search, setSearch] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [trends, setTrends] = useState(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  
  useEffect(() => {
    fetch(`http://localhost:8000/api/restaurants?page=${page}&limit=${perPage}&search=${search}`)
      .then((res) => res.json())
      .then((data) => setRestaurants(data))
      .catch((err) => console.error(err));
  }, [page, perPage, search]);

  
  const fetchTrends = (restaurantId) => {
    fetch(`http://localhost:8000/api/restaurants/${restaurantId}/trends`)
      .then((res) => res.json())
      .then((data) => setTrends(data))
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <h1>Restaurant Trends</h1>

     
      <input
        type="text"
        placeholder="Search restaurants"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); 
        }}
        className="form-control mb-3"
      />

     
      <div>
        <h3>Restaurants</h3>
        {restaurants.data?.length > 0 ? (
          restaurants.data.map((restaurant) => (
            <div key={restaurant.id} style={{ marginBottom: "10px" }}>
              <button
                className="btn btn-outline-primary"
                onClick={() => {
                  setSelectedRestaurant(restaurant);
                  fetchTrends(restaurant.id);
                }}
              >
                {restaurant.name}
              </button>
            </div>
          ))
        ) : (
          <p>No restaurants found</p>
        )}
      </div>

      {restaurants.last_page && restaurants.last_page > 1 && (
        <div style={{ marginTop: "20px" }}>
          {Array.from({ length: restaurants.last_page }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`btn btn-sm ${p === restaurants.current_page ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setPage(p)}
              style={{ marginRight: "5px" }}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {trends && selectedRestaurant && (
        <div style={{ marginTop: "30px" }}>
          <h3>Trends for {selectedRestaurant.name}</h3>

          <div>
            <h4>Daily Orders</h4>
            <ul>
              {trends.dailyOrders.map((d) => (
                <li key={d.date}>
                  {d.date}: {d.count} orders
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Daily Revenue</h4>
            <ul>
              {trends.dailyRevenue.map((d) => (
                <li key={d.date}>
                  {d.date}: ${d.revenue}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Average Order Value</h4>
            <ul>
              {trends.averageOrderValue.map((d) => (
                <li key={d.date}>
                  {d.date}: ${d.avgValue}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Peak Hours</h4>
            <ul>
              {trends.peakHours.map((d) => (
                <li key={d.date}>
                  {d.date}: {d.peakHour}:00
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendsPage;
