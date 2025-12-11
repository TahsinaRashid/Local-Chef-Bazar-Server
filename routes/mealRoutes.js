// local-chef-bazar-server/routes/mealRoutes.js
const express = require('express');
const router = express.Router();
const Meal = require('../models/Meal');

// --- Placeholder for Authentication Middleware ---
// NOTE: This is a placeholder. In a real application, this would decode a JWT 
// token from the header to identify the user.
const verifyAuth = (req, res, next) => {
    // For now, we will assume the user is NOT logged in if no header is present.
    // Replace 'req.headers.authorization' with your actual token check.
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        // If a token exists, we simulate a logged-in user for the conditional check
        req.user = { id: 'user123', role: 'customer' }; 
        next();
    } else {
        // If no token or invalid format, the user is treated as logged out (public access)
        req.user = null; 
        next();
    }
};


// 1. PUBLIC ROUTE: GET /api/meals
// Fetches all meals for the card view, supporting sorting by price.
router.get('/meals', async (req, res) => {
    try {
        const { sort, order } = req.query; // e.g., sort=price, order=asc|desc
        
        let sortQuery = {};
        
        // Handle Sorting Logic: Use 1 for ASC, -1 for DESC
        if (sort === 'price' && (order === 'asc' || order === 'desc')) {
            const sortOrderValue = order === 'desc' ? -1 : 1; 
            sortQuery = { foodPrice: sortOrderValue };
        } else {
            // Default sort: newest meals first
            sortQuery = { createdAt: -1 }; 
        }

        // Fetch Meals: Use .populate() to get the Chef Name
        const meals = await Meal.find()
            .populate('chefId', 'name') // Only fetch the 'name' field from the 'Chef' model
            .sort(sortQuery)
            .lean(); // Use .lean() for faster query execution when not saving changes
        
        // Transform Data: Prepare the minimal, clean structure required by the frontend card
        const mealCards = meals.map(meal => ({
            _id: meal._id,
            foodName: meal.foodName,
            foodImage: meal.foodImage,
            foodPrice: meal.foodPrice,
            foodRating: meal.foodRating,
            deliveryArea: meal.deliveryArea,
            // Extracted Chef details from the populated 'chefId' object
            chefName: meal.chefId ? meal.chefId.name : 'N/A',
            chefId: meal.chefId ? meal.chefId._id : null,    
        }));

        res.json(mealCards); // Send the sorted and formatted array

    } catch (error) {
        console.error("Error fetching meals:", error);
        res.status(500).json({ message: "Server error while retrieving meals." });
    }
});


// 2. CONDITIONAL ROUTE: GET /api/meals/:id
// Fetches meal details. Conditional access based on login status.
router.get('/meals/:id', verifyAuth, async (req, res) => {
    const mealId = req.params.id;
    
    // --- Conditional Access Check ---
    if (!req.user) {
         // User is NOT logged in: Deny access (401)
         // The frontend will intercept this 401 status and redirect to the Login Page
         return res.status(401).json({ 
            message: "Authentication required to view meal details. Please log in." 
        });
    }

    // --- Access Granted: Fetch Details ---
    try {
        const meal = await Meal.findById(mealId)
            .populate('chefId', 'name')
            .lean();

        if (!meal) {
            return res.status(404).json({ message: "Meal not found." });
        }
        
        // Return full meal details (assuming this includes more info than the card)
        res.json({
            ...meal,
            chefName: meal.chefId.name,
            // Include other sensitive/detailed info here
        });

    } catch (error) {
        console.error(`Error fetching meal ${mealId}:`, error);
        res.status(500).json({ message: "Server error." });
    }
});

module.exports = router;