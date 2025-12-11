// local-chef-bazar-server/models/Meal.js
const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
    foodName: { 
        type: String, 
        required: true 
    },
    foodImage: { 
        type: String, 
        required: true 
    },
    foodPrice: { 
        type: Number, 
        required: true 
    },
    foodRating: { 
        type: Number, 
        default: 0, 
        min: 0, 
        max: 5 
    },
    deliveryArea: { 
        type: String, 
        required: true 
    },
    // Reference to the Chef model
    chefId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Chef', // Matches the model name in Chef.js
        required: true 
    },
}, { timestamps: true });

// Create an index for faster price sorting
mealSchema.index({ foodPrice: 1 });

module.exports = mongoose.model('Meal', mealSchema);