// // local-chef-bazar-server/models/Chef.js
// const mongoose = require('mongoose');

// const chefSchema = new mongoose.Schema({
//     name: { 
//         type: String, 
//         required: true,
//         trim: true 
//     },
//     // You can add more chef details here (e.g., bio, contact)
// });

// module.exports = mongoose.model('Chef', chefSchema);
const mongoose = require('mongoose');

const chefSchema = new mongoose.Schema({
  name: { type: String, required: true },
  experience: { type: Number, default: 0 },
  bio: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Chef', chefSchema);
