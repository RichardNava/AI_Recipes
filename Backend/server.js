const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:3001', 'http://127.0.0.1:4200'],
  credentials: true,
  optionsSuccessStatus: 200
}));
app.use(express.json()); // for parsing application/json

// Routes
const recipeRoutes = require('./routes/recipeRoutes');
app.use('/api/recipes', recipeRoutes);
app.use('/api/recipes', recipeRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});