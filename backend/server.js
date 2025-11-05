const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Parses incoming JSON

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);


// After middlewares
const courseRoutes = require('./routes/courseRoutes');
app.use('/api/courses', courseRoutes);

const enrollmentRoutes = require("./routes/enrollmentRoutes");

app.use("/api/enrollments", enrollmentRoutes);


const batchRoutes = require('./routes/batchRoutes');
app.use('/api/batches', batchRoutes);

const admissionRoutes = require('./routes/admissionRoutes');
app.use('/api/admissions', admissionRoutes);

const contactRoutes = require('./routes/contactRoutes');
app.use('/api/contact', contactRoutes);

const placementRoutes = require('./routes/placementRoutes');
app.use('/api/placements', placementRoutes);





// Connect to MongoDB


require('dotenv').config();


mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch(err => console.log("DB Error: ", err));




// Default route
app.get('/', (req, res) => {
  res.send('IT Training Institute Backend Running');
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
