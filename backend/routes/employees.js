const express = require('express');
const router = express.Router();
const pool = require('../db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure uploads folder exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// multer config
const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9) + path.extname(file.originalname);
    cb(null, unique);
  }
});
const upload = multer({ storage });

// GET all employees
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employees ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// GET single employee
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employees WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// POST add employee
router.post('/', upload.single('photo'), async (req, res) => {
  try {
    const { name, employee_id, department, designation, project, type, status } = req.body;
    const photo = req.file ? req.file.filename : null;

    const sql = `INSERT INTO employees (name, employee_id, department, designation, project, type, status, photo)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    await pool.query(sql, [name, employee_id, department, designation, project, type, status, photo]);

    res.status(201).json({ message: 'Employee added' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT update employee
router.put('/:id', upload.single('photo'), async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await pool.query('SELECT * FROM employees WHERE id = ?', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });

    const existing = rows[0];
    const { name, employee_id, department, designation, project, type, status } = req.body;
    let photo = existing.photo;

    if (req.file) {
      if (existing.photo) {
        const oldPath = path.join(uploadsDir, existing.photo);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      photo = req.file.filename;
    }

    const sql = `UPDATE employees SET name=?, employee_id=?, department=?, designation=?, project=?, type=?, status=?, photo=? WHERE id=?`;
    await pool.query(sql, [name, employee_id, department, designation, project, type, status, photo, id]);

    res.json({ message: 'Employee updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE employee
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await pool.query('SELECT * FROM employees WHERE id = ?', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    const employee = rows[0];

    await pool.query('DELETE FROM employees WHERE id = ?', [id]);

    if (employee.photo) {
      const filePath = path.join(uploadsDir, employee.photo);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    res.json({ message: 'Employee deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;
