// // // models/Review.js
// // const mongoose = require('mongoose');

// // const reviewSchema = new mongoose.Schema({
// //     foodId: {
// //         type: mongoose.Schema.Types.ObjectId,
// //         ref: 'Meal', // Links the review to the specific meal
// //         required: true,
// //     },
// //     reviewerName: { type: String, required: true },
// //     reviewerImage: { type: String },
// //     rating: { type: Number, required: true, min: 1, max: 5 },
// //     comment: { type: String, required: true },
// //     // Ensure date is tracked automatically or manually if needed
// //     date: { type: Date, default: Date.now }, 
// // });

// // module.exports = mongoose.model('Review', reviewSchema);

// // POST /api/reviews
// router.post('/reviews', verifyAuth, async (req, res) => {
//     if (!req.user || !req.user.email) {
//         return res.status(401).json({ message: "Login required to submit a review." });
//     }

//     const { foodId, rating, comment } = req.body;
//     const reviewerName = req.user.name || req.user.email;
//     const reviewerImage = req.user.image || 'https://i.ibb.co/default-user.jpg';

//     try {
//         const newReview = new Review({
//             foodId,
//             reviewerName,
//             reviewerImage,
//             rating,
//             comment,
//             date: new Date(),
//         });

//         await newReview.save();

//         // Always return reviewerName & reviewerImage
//         res.status(201).json({ 
//             message: "Review submitted successfully!", 
//             review: {
//                 _id: newReview._id,
//                 foodId: newReview.foodId,
//                 reviewerName: newReview.reviewerName,
//                 reviewerImage: newReview.reviewerImage,
//                 rating: newReview.rating,
//                 comment: newReview.comment,
//                 date: newReview.date,
//             }
//         });
//     } catch (error) {
//         console.error("Error submitting review:", error);
//         res.status(500).json({ message: "Failed to submit review." });
//     }
// });
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Meal',
    required: true
  },
  reviewerName: { type: String, required: true },
  reviewerImage: { type: String },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', reviewSchema);
