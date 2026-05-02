Backend Logging & Notification Service
Overview

This project implements a backend service with structured logging and a notification processing endpoint. It includes middleware-based logging and an API to fetch and return top priority notifications.

Features
Global logging middleware
Structured log format (stack, level, package, message)
External logging API integration
Notification API integration
Priority-based sorting of notifications
Returns top 10 notifications
Tech Stack
Node.js
Express.js
Axios
Setup
Install dependencies
npm install
Add your access token in server.js
const token = 'YOUR_ACCESS_TOKEN';
Start the server
npm start
API Endpoints
GET /test

Returns a basic response to verify server status.

GET /notifications

Fetches notifications from external API, sorts by priority and recency, and returns top 10.

Logging

All requests are logged using middleware and a reusable logging function. Logs include request details and response status.

Notes
No database is used
No frontend is included
Token should not be exposed in production
