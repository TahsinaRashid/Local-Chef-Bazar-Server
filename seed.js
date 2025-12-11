// local-chef-bazar-server/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Chef = require('./models/Chef');
const Meal = require('./models/Meal');

const DB_URI = process.env.MONGODB_URI;

// --- Sample Data ---
const seedData = async () => {
    await mongoose.connect(DB_URI);
    console.log('🔗 MongoDB connected for seeding...');

    try {
        // 1. Clean old data
        await Chef.deleteMany({});
        await Meal.deleteMany({});
        console.log('🧹 Existing data cleared.');

        // 2. Create Chefs
        const chefs = [
            { name: 'Chef Gordon' },
            { name: 'Chef Julia' },
            { name: 'Chef Remy' },
            { name: 'Chef Marco' },
            { name: 'Chef Sarah' },
            { name: 'Chef Kenji' },
        ];

        const createdChefs = await Chef.insertMany(chefs);
        console.log(`👨‍🍳 Created ${createdChefs.length} chefs.`);

        const [chefGordon, chefJulia, chefRemy, chefMarco, chefSarah, chefKenji] = createdChefs;

        // 3. Seed Meals (12 TOTAL)
        const meals = [
            // Existing 4
            {
                chefId: chefGordon._id,
                foodName: 'Wellington Beef Steak',
                foodImage: 'https://i.postimg.cc/76Ff3g9z/beef.jpg',
                foodPrice: 28.50,
                foodRating: 4.8,
                deliveryArea: 'Downtown Core',
            },
            {
                chefId: chefJulia._id,
                foodName: 'Classic French Onion Soup',
                foodImage: 'https://i.postimg.cc/HxzTxXKz/download-(15).jpg',
                foodPrice: 10.99,
                foodRating: 4.2,
                deliveryArea: 'North End',
            },
            {
                chefId: chefGordon._id,
                foodName: 'Seared Scallops',
                foodImage: 'https://i.postimg.cc/vm61cqL9/download-(14).jpg',
                foodPrice: 19.75,
                foodRating: 5.0,
                deliveryArea: 'Downtown Core',
            },
            {
                chefId: chefRemy._id,
                foodName: 'Ratatouille Platter',
                foodImage: 'https://i.postimg.cc/pTXgs7GP/download-(16).jpg',
                foodPrice: 14.25,
                foodRating: 4.5,
                deliveryArea: 'East Village',
            },

            // --- New 8 meals ---
            {
                chefId: chefMarco._id,
                foodName: 'Artisan Sourdough Pizza',
                foodImage: 'https://i.postimg.cc/ZRWhT28Z/download-(17).jpg',
                foodPrice: 15.00,
                foodRating: 4.9,
                deliveryArea: 'North Hills',
            },
            {
                chefId: chefSarah._id,
                foodName: 'Spicy Thai Basil Chicken',
                foodImage: 'https://i.postimg.cc/Zq1wdMGQ/images-(1).jpg',
                foodPrice: 13.00,
                foodRating: 4.7,
                deliveryArea: 'Uptown',
            },
            {
                chefId: chefJulia._id,
                foodName: 'Vegan Buddha Bowl',
                foodImage: 'https://i.postimg.cc/Njn43njm/download-(19).jpg',
                foodPrice: 10.50,
                foodRating: 4.9,
                deliveryArea: 'Westside',
            },
            {
                chefId: chefGordon._id,
                foodName: 'Authentic Beef Lasagna',
                foodImage: 'https://i.postimg.cc/hGx9HPYH/download-(20).jpg',
                foodPrice: 12.00,
                foodRating: 4.8,
                deliveryArea: 'Downtown Area',
            },
            {
                chefId: chefKenji._id,
                foodName: 'Deluxe Sushi Platter',
                foodImage: 'https://i.postimg.cc/TP8bqvPV/download-(21).jpg',
                foodPrice: 22.00,
                foodRating: 4.9,
                deliveryArea: 'Downtown',
            },
            {
                chefId: chefMarco._id,
                foodName: 'Creamy Pasta Carbonara',
                foodImage: 'https://i.postimg.cc/T1P5YRky/download-(22).jpg',
                foodPrice: 14.50,
                foodRating: 4.6,
                deliveryArea: 'Little Italy',
            },
            {
                chefId: chefSarah._id,
                foodName: 'Street Style Tacos',
                foodImage: 'https://i.postimg.cc/cLDn2tTb/taxos.webp',
                foodPrice: 9.00,
                foodRating: 4.7,
                deliveryArea: 'Mission District',
            },
            {
                chefId: chefKenji._id,
                foodName: 'Classic Smash Burger',
                foodImage: 'https://i.postimg.cc/KYKTtvFY/images.jpg',
                foodPrice: 11.50,
                foodRating: 4.5,
                deliveryArea: 'Suburbs',
            },
        ];

        await Meal.insertMany(meals);
        console.log(`🍔 Created ${meals.length} meals (12 total).`);

        console.log('🎉 Database seeding complete!');

    } catch (error) {
        console.error('❌ Error during data seeding:', error);
    } finally {
        await mongoose.disconnect();
        console.log('🛑 MongoDB disconnected.');
    }
};

seedData();
