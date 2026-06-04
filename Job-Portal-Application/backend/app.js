const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const connectDB = require('./config/db');

const cors = require('cors');

// Load env vars
dotenv.config();

// Connect to database
connectDB();


const app = express();

// CORS configuration
app.use(cors({
    origin: 'http://localhost:5173', // React dev server
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

// Body parser
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Custom middleware to support JSON responses from traditional controllers
app.use((req, res, next) => {
    const originalRender = res.render;
    const originalRedirect = res.redirect;

    res.render = function(view, options, callback) {
        if (req.xhr || req.headers.accept?.includes('application/json')) {
            const success = !options?.error;
            return res.json({ success, ...options });
        }
        return originalRender.call(this, view, options, callback);
    };

    res.redirect = function(url) {
        if (req.xhr || req.headers.accept?.includes('application/json')) {
            return res.json({ success: true, redirect: url, user: req.session.user });
        }
        return originalRedirect.call(this, url);
    };

    next();
});

// Static folder
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// EJS
app.set('view engine', 'ejs');

// Session configuration
app.use(session({
    name: 'sid',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ 
        mongoUrl: process.env.MONGODB_URI,
        collectionName: 'sessions' 
    }),
    cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 1 day
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    }
}));

// Global variables for templates
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/authRoutes'));
app.use('/jobs', require('./routes/jobRoutes'));
app.use('/applications', require('./routes/applicationRoutes'));
app.use('/dashboard', require('./routes/dashboardRoutes'));
app.use('/admin', require('./routes/adminRoutes'));

// Global manual error handler for Multer and other errors
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { 
        message: err.message || 'Something went wrong on the server!' 
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
