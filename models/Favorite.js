// // models/Favorite.js
// const mongoose = require('mongoose');

// const favoriteSchema = new mongoose.Schema({
//     userEmail: {
//         type: String,
//         required: true,
//     },
//     mealId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Meal',
//         required: true,
//     },
//     mealName: { type: String, required: true },
//     chefId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef' },
//     chefName: { type: String },
//     price: { type: Number },
//     addedTime: { type: Date, default: Date.now },
// });

// // CRITICAL: Ensure a user can only favorite a meal once
// favoriteSchema.index({ userEmail: 1, mealId: 1 }, { unique: true });

// module.exports = mongoose.model('Favorite', favoriteSchema);

const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  mealId: { type: mongoose.Schema.Types.ObjectId, ref: 'Meal', required: true },
  mealName: { type: String },
  chefId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef' },
  chefName: { type: String },
  price: { type: Number },
  addedTime: { type: Date, default: Date.now }
});

// unique index per user+meal to prevent duplicates
favoriteSchema.index({ userEmail: 1, mealId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
