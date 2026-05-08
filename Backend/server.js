const app = require('./app');
const { env } = require('./config/env');
const { connectDB } = require('./config/database');
const express = require('express');

connectDB()
  .then(() => {
    app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });
