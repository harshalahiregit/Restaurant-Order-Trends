import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-title">Kitchen Spurse</h1>

      <div className="banner-container">
        <img
          src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Kitchen Banner"
          className="banner-image"
        />
        <div className="banner-text">Welcome to Kitchen Spurs</div>
      </div>

      <div className="address-container">
        <h3>Our Address</h3>
        <p>123 Main Street, City, Mumbai</p>
      </div>

      <div className="map-container">


        
        <iframe
          title="kitchen-map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241316.2289725881!2d72.71412695097185!3d19.08280670432109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1759128343405!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Home;
