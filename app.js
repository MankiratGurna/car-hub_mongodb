require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();

// Trust proxy is required if your app is hosted behind a proxy (like NGINX or load balancers) to handle HTTPS correctly
app.set('trust proxy', 1);

const dbConnection = require('./database/dbConnection.js');
dbConnection();
const userRouter = require('./routes/userRouter');



app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const session = require('express-session');
app.use(session({
    secret: process.env.SESSION_SECRET || 'car-hub-secret-key', // Secure secret for production
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: process.env.NODE_ENV === 'production', // Automatically true in production (HTTPS)
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));


// serve css and other static files
app.use(express.static(path.join(__dirname, 'public')));

// use router
app.use('/', userRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Also accessible via domain if configured (e.g., link-carhub.com)`);
});
