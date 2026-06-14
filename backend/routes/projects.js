const express = require('express');
const jwt = require('jsonwebtoken');
const Project = require('../models/Project');
const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, error: 'Not authorized' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Not authorized' });
  }
};

router.use(verifyToken);

// GET ALL PROJECTS
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({ user: req.userId }).sort('-createdAt');
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// CREATE PROJECT
router.post('/', async (req, res) => {
  try {
    const project = await Project.create({ ...req.body, user: req.userId });
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE PROJECT
router.delete('/:id', async (req, res) => {
  try {
    await Project.findOneAndDelete({ _id: req.params.id, user: req.userId });
    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// SAVE GENERATED RESULTS
router.post('/:id/results', async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { generatedData: req.body.results, status: 'completed' },
      { new: true }
    );
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;