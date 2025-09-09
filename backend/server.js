require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const employeesRouter = require('./routes/employees');

const app = express();
app.use(cors());
app.use(express.json());

// serve uploaded photos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// mount API
app.use('/api/employees', employeesRouter);

// default route
app.get('/', (req, res) => res.send('Employee Management API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
