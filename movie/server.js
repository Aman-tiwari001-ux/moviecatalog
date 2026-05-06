const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));


// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/movieDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


// Routes
app.use('/api/movies', require('./movies'));


// Server Start
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});