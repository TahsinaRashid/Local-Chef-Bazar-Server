// // // models/Order.js
// // const mongoose = require('mongoose');

// // const orderSchema = new mongoose.Schema({
// //     foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Meal', required: true },
// //     mealName: { type: String, required: true },
// //     price: { type: Number, required: true },
// //     quantity: { type: Number, required: true },
// //     chefId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef', required: true },
// //     paymentStatus: { type: String, default: "Pending" },
// //     userEmail: { type: String, required: true },
// //     userAddress: { type: String, required: true },
// //     orderStatus: { type: String, default: "pending" },
// //     orderTime: { type: Date, default: Date.now }
// // }, { collection: 'order_collection' });

// // module.exports = mongoose.model('Order', orderSchema);
// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//   foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Meal', required: true },
//   mealName: { type: String, required: true },
//   price: { type: Number, required: true },
//   quantity: { type: Number, required: true },
//   chefId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef', required: true },
//   paymentStatus: { type: String, default: "Pending" },
//   userEmail: { type: String, required: true },
//   userAddress: { type: String, required: true },
//   orderStatus: { type: String, default: "pending" },
//   orderTime: { type: Date, default: Date.now }
// }, { collection: 'order_collection' });

// module.exports = mongoose.model('Order', orderSchema);




const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Meal",
    required: true,
  },
  mealName: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  chefId: {
    type: String,
    required: true,
  },
  paymentStatus: {
    type: String,
    default: "Pending",
  },
  userEmail: {
    type: String,
    required: true,
  },
  userAddress: {
    type: String,
    required: true,
  },
  orderStatus: {
    type: String,
    default: "pending",
  },
  orderTime: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", orderSchema);
