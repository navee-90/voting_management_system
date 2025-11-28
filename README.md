# Project setup
-->mkdir voting-management-system && cd voting-management-system
-->mkdir frontend backend

# Frontend
-->npx create-react-app frontend
-->cd frontend
-->npm install react-router-dom axios bootstrap
-->npm start

# Backend
-->cd ../backend
-->npm init -y
-->npm install express mysql2 cors
-->node server.js

# MySQL
-->mysql -u root -p < database.sql
