// local-chef-bazar-server/models/Chef.js
const mongoose = require('mongoose');

const chefSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true,
        trim: true 
    },
    // You can add more chef details here (e.g., bio, contact)
});

module.exports = mongoose.model('Chef', chefSchema);