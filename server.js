require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const employeeRouter = require('./route/routes'); // adjust path
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URL)
.then(() => {
  console.log('MongoDB Atlas connected ');

  // Mount router AFTER connection
  app.use('/sweedal', employeeRouter);

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.error('MongoDB connection error:', err));