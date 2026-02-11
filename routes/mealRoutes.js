// const express = require('express');
// const router = express.Router();



// const Meal = require('../models/Meal');

// const Review = require('../models/Review');

// const Favorite = require('../models/Favorite');

// const Order = require('../models/Order');

// const verifyToken = require('../middlewares/verifyToken');



// // ------------------------- PUBLIC: Get meals (cards) -------------------------

// router.get('/meals', async (req, res) => {

//   try {

//     const { sort, order } = req.query;

//     let sortQuery = { createdAt: -1 };

//     if (sort === 'price' && (order === 'asc' || order === 'desc')) {

//       sortQuery = { foodPrice: order === 'desc' ? -1 : 1 };

//     }

//     const meals = await Meal.find().populate('chefId', 'name').sort(sortQuery).lean();

//     const result = meals.map(m => ({

//       _id: m._id,

//       foodName: m.foodName,

//       foodImage: m.foodImage,

//       foodPrice: m.foodPrice,

//       foodRating: m.foodRating,

//       deliveryArea: m.deliveryArea,

//       chefName: m.chefId ? m.chefId.name : 'Unknown',

//       chefId: m.chefId ? m.chefId._id : null

//     }));

//     res.json(result);

//   } catch (err) {

//     console.error('Get meals error:', err);

//     res.status(500).json({ message: 'Server error' });

//   }

// });



// // ------------------------- PRIVATE: Meal details -------------------------

// router.get('/meals/:id/details', verifyToken, async (req, res) => {

//   try {

//     const meal = await Meal.findById(req.params.id).populate('chefId', 'name experience').lean();

//     if (!meal) return res.status(404).json({ message: 'Meal not found' });



//     const reviews = await Review.find({ foodId: req.params.id }).sort({ date: -1 }).lean();

//     const isFavorite = await Favorite.exists({ userEmail: req.user.email, mealId: req.params.id });



//     res.json({

//       _id: meal._id,

//       foodName: meal.foodName,

//       foodImage: meal.foodImage,

//       price: meal.foodPrice,

//       rating: meal.foodRating,

//       ingredients: meal.ingredients || [],

//       deliveryArea: meal.deliveryArea,

//       estimatedDeliveryTime: meal.estimatedDeliveryTime || '45-60 mins',

//       chefName: meal.chefId ? meal.chefId.name : 'Unknown',

//       chefExperience: meal.chefId ? meal.chefId.experience : 'N/A',

//       chefId: meal.chefId ? meal.chefId._id : null,

//       reviews,

//       isFavorite: !!isFavorite

//     });

//   } catch (err) {

//     console.error('Meal details error:', err);

//     res.status(500).json({ message: 'Server error' });

//   }

// });



// // ------------------------- PRIVATE: Post review -------------------------

// router.post('/reviews', verifyToken, async (req, res) => {

//   const { foodId, rating, comment } = req.body;

//   if (!foodId || !rating || !comment) return res.status(400).json({ message: 'All fields required' });



//   try {

//     const review = await Review.create({

//       foodId,

//       reviewerName: req.user.name || req.user.email,

//       reviewerImage: req.user.image || 'https://i.ibb.co/default-user.jpg',

//       rating,

//       comment

//     });

//     res.status(201).json({ message: 'Review submitted successfully!', review });

//   } catch (err) {

//     console.error('Review submit error:', err);

//     res.status(500).json({ message: 'Failed to submit review' });

//   }

// });



// // ------------------------- PRIVATE: Add favorite -------------------------

// router.post('/favorites', verifyToken, async (req, res) => {

//   try {

//     const { mealId, mealName, chefId, chefName, price } = req.body;

//     if (!mealId) return res.status(400).json({ message: 'mealId required' });



//     const exists = await Favorite.findOne({ userEmail: req.user.email, mealId });

//     if (exists) return res.status(409).json({ message: 'Meal already in favorites' });



//     const fav = await Favorite.create({

//       userEmail: req.user.email,

//       mealId,

//       mealName,

//       chefId,

//       chefName,

//       price

//     });



//     res.status(201).json({ message: 'Meal added to favorites successfully!', favorite: fav });

//   } catch (err) {

//     console.error('Favorite error:', err);

//     res.status(500).json({ message: 'Failed to add to favorites' });

//   }

// });



// // ------------------------- PRIVATE: Create order -------------------------

// router.post('/orders', verifyToken, async (req, res) => {

//   const { foodId, mealName, price, quantity, chefId, userAddress } = req.body;

//   if (!foodId || !mealName || !price || !quantity || !chefId || !userAddress) {

//     return res.status(400).json({ message: 'Missing required order fields' });

//   }



//   try {

//     const newOrder = await Order.create({

//       foodId,

//       mealName,

//       price,

//       quantity,

//       chefId,

//       userEmail: req.user.email,

//       userAddress,

//       orderStatus: 'pending',

//       paymentStatus: 'Pending',

//       orderTime: new Date()

//     });



//     console.log('📦 New Order Saved:', newOrder);

//     res.status(201).json({ message: 'Order placed successfully!', order: newOrder });

//   } catch (err) {

//     console.error('Order error:', err);

//     res.status(500).json({ message: 'Failed to place order.' });

//   }

// });



// module.exports = router;


const express = require('express');

const router = express.Router();



const Meal = require('../models/Meal');

const Review = require('../models/Review');

const Favorite = require('../models/Favorite');

const Order = require('../models/Order');

const verifyToken = require('../middlewares/verifyToken');



// ------------------------- PUBLIC: Get meals (cards) -------------------------

router.get('/meals', async (req, res) => {

  try {

    const { sort, order } = req.query;

    let sortQuery = { createdAt: -1 };

    if (sort === 'price' && (order === 'asc' || order === 'desc')) {

      sortQuery = { foodPrice: order === 'desc' ? -1 : 1 };

    }

    const meals = await Meal.find().populate('chefId', 'name').sort(sortQuery).lean();

    const result = meals.map(m => ({

      _id: m._id,

      foodName: m.foodName,

      foodImage: m.foodImage,

      foodPrice: m.foodPrice,

      foodRating: m.foodRating,

      deliveryArea: m.deliveryArea,

      chefName: m.chefId ? m.chefId.name : 'Unknown',

      chefId: m.chefId ? m.chefId._id : null

    }));

    res.json(result);

  } catch (err) {

    console.error('Get meals error:', err);

    res.status(500).json({ message: 'Server error' });

  }

});



// ------------------------- PRIVATE: Meal details -------------------------

router.get('/meals/:id/details', async (req, res) => {

  try {

    const meal = await Meal.findById(req.params.id).populate('chefId', 'name experience').lean();

    if (!meal) return res.status(404).json({ message: 'Meal not found' });



    const reviews = await Review.find({ foodId: req.params.id }).sort({ date: -1 }).lean();

    const isFavorite = await Favorite.exists({ userEmail: req.user.email, mealId: req.params.id });



    res.json({

      _id: meal._id,

      foodName: meal.foodName,

      foodImage: meal.foodImage,

      price: meal.foodPrice,

      rating: meal.foodRating,

      ingredients: meal.ingredients || [],

      deliveryArea: meal.deliveryArea,

      estimatedDeliveryTime: meal.estimatedDeliveryTime || '45-60 mins',

      chefName: meal.chefId ? meal.chefId.name : 'Unknown',

      chefExperience: meal.chefId ? meal.chefId.experience : 'N/A',

      chefId: meal.chefId ? meal.chefId._id : null,

      reviews,

      isFavorite: !!isFavorite

    });

  } catch (err) {

    console.error('Meal details error:', err);

    res.status(500).json({ message: 'Server error' });

  }

});



// ------------------------- PRIVATE: Post review -------------------------

router.post('/reviews', verifyToken, async (req, res) => {

  const { foodId, rating, comment } = req.body;

  if (!foodId || !rating || !comment) return res.status(400).json({ message: 'All fields required' });



  try {

    const review = await Review.create({

      foodId,

      reviewerName: req.user.name || req.user.email,

      reviewerImage: req.user.image || 'https://i.ibb.co/default-user.jpg',

      rating,

      comment

    });

    res.status(201).json({ message: 'Review submitted successfully!', review });

  } catch (err) {

    console.error('Review submit error:', err);

    res.status(500).json({ message: 'Failed to submit review' });

  }

});



// ------------------------- PRIVATE: Add favorite -------------------------

router.post('/favorites', verifyToken, async (req, res) => {

  try {

    const { mealId, mealName, chefId, chefName, price } = req.body;

    if (!mealId) return res.status(400).json({ message: 'mealId required' });



    const exists = await Favorite.findOne({ userEmail: req.user.email, mealId });

    if (exists) return res.status(409).json({ message: 'Meal already in favorites' });



    const fav = await Favorite.create({

      userEmail: req.user.email,

      mealId,

      mealName,

      chefId,

      chefName,

      price

    });



    res.status(201).json({ message: 'Meal added to favorites successfully!', favorite: fav });

  } catch (err) {

    console.error('Favorite error:', err);

    res.status(500).json({ message: 'Failed to add to favorites' });

  }

});



// ------------------------- PRIVATE: Create order -------------------------

router.post('/orders', verifyToken, async (req, res) => {

  const { foodId, mealName, price, quantity, chefId, userAddress } = req.body;

  if (!foodId || !mealName || !price || !quantity || !chefId || !userAddress) {

    return res.status(400).json({ message: 'Missing required order fields' });

  }



  try {

    const newOrder = await Order.create({

      foodId,

      mealName,

      price,

      quantity,

      chefId,

      userEmail: req.user.email,

      userAddress,

      orderStatus: 'pending',

      paymentStatus: 'Pending',

      orderTime: new Date()

    });



    console.log('📦 New Order Saved:', newOrder);

    res.status(201).json({ message: 'Order placed successfully!', order: newOrder });

  } catch (err) {

    console.error('Order error:', err);

    res.status(500).json({ message: 'Failed to place order.' });

  }

});



module.exports = router;