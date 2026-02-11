// // // // local-chef-bazar-server/server.js
// // // require('dotenv').config(); // Load environment variables from .env file

// // // const express = require('express');
// // // const mongoose = require('mongoose');
// // // const cors = require('cors');

// // // // Import the meal routes we created in Step 3
// // // const mealRoutes = require('./routes/mealRoutes'); 

// // // const app = express();
// // // // Load configuration from .env
// // // const PORT = process.env.PORT || 5000;
// // // const DB_URI = process.env.MONGODB_URI;

// // // // --- 1. Middleware Setup ---
// // // // Enable CORS for frontend communication (adjust origin for production)
// // // app.use(cors()); 

// // // // Enable Express to parse JSON bodies (for POST and PUT requests)
// // // app.use(express.json()); 


// // // // --- 2. MongoDB Connection ---
// // // if (!DB_URI) {
// // //     console.error("❌ MONGODB_URI not defined in .env file. Please check your configuration.");
// // //     process.exit(1);
// // // }

// // // mongoose.connect(DB_URI)
// // //     .then(() => console.log('✅ MongoDB connected successfully.'))
// // //     .catch(err => {
// // //         console.error('❌ MongoDB connection error:', err);
// // //         process.exit(1); // Exit process with failure code
// // //     });


// // // // --- 3. Route Registration ---
// // // // Link the mealRoutes to the '/api' base path
// // // app.use('/api', mealRoutes); 

// // // // Basic default route
// // // app.get('/', (req, res) => {
// // //     res.send('Local Chef Bazar API is running.');
// // // });


// // // // --- 4. Start Server ---
// // // app.listen(PORT, () => {
// // //     console.log(`Server running on http://localhost:${PORT}`);
// // // });

// // // local-chef-bazar-server/server.js
// // require('dotenv').config(); 
// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');

// // // Import Routes
// // const mealRoutes = require('./routes/mealRoutes'); 

// // // === CRITICAL FIX: ENSURE MODELS ARE LOADED ===
// // // You must require all models that reference each other (Chef, Meal) here.
// // require('./models/Chef'); // <-- ADD THIS
// // require('./models/Meal'); // <-- ADD THIS (optional but good practice)
// // require('./models/Review');
// // require('./models/Favorite');
// // // ===============================================

// // const app = express();
// // const PORT = process.env.PORT || 5000;
// // const DB_URI = process.env.MONGODB_URI;

// // // --- 1. Middleware Setup ---
// // app.use(cors()); 
// // app.use(express.json()); 

// // // --- 2. MongoDB Connection ---
// // // ... (Connection code remains the same) ...

// // mongoose.connect(DB_URI)
// //     .then(() => console.log('✅ MongoDB connected successfully.'))
// //     .catch(err => {
// //         console.error('❌ MongoDB connection error:', err);
// //         process.exit(1);
// //     });

// // // --- 3. Route Registration ---
// // app.use('/api', mealRoutes); 

// // // ... (Rest of server.js) ...

// // app.listen(PORT, () => {
// //     console.log(`Server running on http://localhost:${PORT}`);
// // });

// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const mealRoutes = require('./routes/mealRoutes');

// // Ensure all models are pre-loaded
// require('./models/Chef');
// require('./models/Meal');
// require('./models/Review');
// require('./models/Favorite');
// require('./models/Order');

// const app = express();
// const PORT = process.env.PORT || 5000;
// const DB_URI = process.env.MONGODB_URI;

// // --- Middleware ---
// app.use(cors());
// app.use(express.json());

// // --- MongoDB Connection ---
// mongoose.connect(DB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })
// .then(() => console.log('✅ MongoDB connected successfully.'))
// .catch(err => {
//     console.error('❌ MongoDB connection error:', err);
//     process.exit(1);
// });

// // --- Routes ---
// app.use('/api', mealRoutes);

// // --- Start Server ---
// app.listen(PORT, () => {
//     console.log(`🚀 Server running at http://localhost:${PORT}`);
// });
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Require routes
const authRoutes = require('./routes/authRoutes');
const mealRoutes = require('./routes/mealRoutes');

// Ensure models are loaded (not strictly necessary if required in routes, but safe)
require('./models/User');
require('./models/Chef');
require('./models/Meal');
require('./models/Review');
require('./models/Favorite');
require('./models/Order');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// Routes
//app.use('/api/auth', authRoutes);     // register/login
app.use('/api', mealRoutes);          // meals, reviews, favorites, orders

// Healthcheck
app.get('/', (req, res) => res.send('Local Chef Bazar API running'));

// Error handler (simple)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
