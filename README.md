# Restaurant Order Trends – Full-Stack Assignment

A full-stack dashboard application to manage and analyze restaurant orders.  
This project includes a **React frontend** and a **Laravel backend**.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Setup Instructions](#setup-instructions)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [Usage](#usage)
- [License](#license)

---

## Project Overview

The Restaurant Dashboard allows restaurant managers to:

- View a list of restaurants with search and sort options.
- Track daily orders, revenue, and average order value.
- Analyze trends per restaurant, including peak order hours.
- Monitor top-performing restaurants.
- Use interactive charts for better insights.

---

## Features

- **Restaurant Management** – View and search restaurants.
- **Order Analytics** – Total revenue, orders, and average order value.
- **Trends Analysis** – Daily revenue and peak hours charts.
- **Top Restaurants** – Highlight best-performing restaurants.
- **Interactive UI** – Sidebar navigation and responsive layout.

---

## Technologies Used

- **Frontend**: React, Recharts, Tailwind CSS
- **Backend**: Laravel (PHP), MySQL
- **Tools**: Axios, Git, Composer

---

## Setup Instructions

### Backend
1. Navigate to the backend folder:
   cd backend
2. Install dependencies (Laravel):
   composer install
3. Set up your .env file with database credentials:
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=kitchen_db
   DB_USERNAME=root
   DB_PASSWORD=
4. Run migrations to create tables:
   php artisan migrate
5. Start the backend server:
   php artisan serve
   The backend API will be available at http://127.0.0.1:8000.


### Frontend
1. Navigate to the frontend folder:
   cd frontend
2. Install dependencies:
   npm install
3. Start the development server:
   npm start
   The frontend will be available at http://localhost:3000.



### Usage
1. Open the frontend in your browser.
2. Use the sidebar to navigate between:
   - Restaurants
   - Orders
   - Restaurant Trends
   - Top Restaurants
   - Settings
3. Select a restaurant from dropdowns to view analytics and charts.
4. Explore total revenue, total orders, average order value, and peak hours for better insights.



### License
This project is for personal and interview purposes. You can use it as a reference for learning full-stack development.
