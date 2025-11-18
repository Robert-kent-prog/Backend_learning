const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const app = express();

// Middleware to parse JSON bodies
app.use(express.json(), cors());

// Connect to MongoDB
mongoose
    .connect('mongodb://localhost:27017/mydatabase')
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log(err));


app.use('/api/users', require('./routes/UserRoutes'));

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});