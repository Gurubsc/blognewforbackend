const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const postRouter = require('./routes/posts');


require('dotenv').config();

//new app
const app = express();
const PORT = process.env.PORT || 10000;

// middleware
app.use(express.json());
app.use(cors());

// routes
app.use('/api/posts', postRouter);

app.get('/', (req, res) => {
  res.send('Hello world');
});

// DB connect
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('DB error:', err.message));

// server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
