const express = require('express');
const path = require('path');

// --- Basic Setup ---
const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
// Enable JSON body parsing for API requests
app.use(express.json());

// --- API Routes ---
const apiRoutes = require('./api/routes');
app.use('/api', apiRoutes);

// A simple test route to ensure the backend is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});


// --- Serve Frontend ---
// Define the path to the frontend directory
const frontendPath = path.join(__dirname, '..', 'frontend');

// Serve static files (HTML, CSS, JS, images) from the frontend directory
app.use(express.static(frontendPath));

// For any other GET request that doesn't match a static file or API route,
// serve the index.html file. This is crucial for single-page applications.
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});


// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Serving frontend from:', frontendPath);
});
