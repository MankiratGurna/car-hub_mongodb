const express = require('express');
const path = require('path');
const multer = require('multer');
const router = express.Router();

// Import Controllers
const viewController = require('../controller/viewController');
const authController = require('../controller/authController');
const serviceController = require('../controller/serviceController');
const carController = require('../controller/carController');
const userController = require('../controller/userController');

// Setup Multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '..', 'public', 'uploads'));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// Authentication middleware
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/login');
};

// View Routes
router.get('/home', viewController.getHomePage);
router.get('/', viewController.getHomePage);
router.get('/contact', viewController.getContactPage);
router.get('/login', viewController.getLoginPage);
router.get('/signup', viewController.getSignupPage);
router.get("/services", isAuthenticated, viewController.getServicesPage);
router.get("/washing", isAuthenticated, viewController.getWashingPage);
router.get("/servicing", isAuthenticated, viewController.getServicingPage);
router.get("/modification", isAuthenticated, viewController.getModificationPage);
router.get("/stock", isAuthenticated, viewController.getStockPage);
router.get("/sell", isAuthenticated, viewController.getSellPage);
router.get('/profile', isAuthenticated, viewController.getProfilePage);

// Auth Routes
router.post('/login', authController.login);
router.post('/signup', authController.signup);
router.get('/logout', authController.logout);

// Service Routes
router.post("/book-service", isAuthenticated, serviceController.bookService);

// Car Routes
router.post("/sell-car", isAuthenticated, upload.fields([{ name: 'documentPhoto', maxCount: 1 }, { name: 'carPhotos', maxCount: 10 }]), carController.sellCar);
router.get("/api/cars-for-sale", carController.getCarsForSale);
router.post("/api/buy-car/:id", isAuthenticated, carController.buyCar);

// User Routes
router.get('/api/my-registrations', isAuthenticated, userController.getMyRegistrations);

module.exports = router;