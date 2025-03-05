const express = require('express');
const userRoutes = require('./routes/userRoutes');
const blogRoutes = require('./routes/blogRoutes');

const app = express();

app.use(express.json());
app.use('/api/user', userRoutes);
app.use('/api/blog', blogRoutes);

module.exports = app;
