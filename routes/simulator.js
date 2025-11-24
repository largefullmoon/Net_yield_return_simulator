const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Simulation = require('../models/Simulation');
const { initializePredictor } = require('../utils/mlPredictor');

// Initialize ML predictor
let predictor = null;
initializePredictor().then(p => {
  predictor = p;
});

// Home page with simulator form
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Net Yield Return Simulator - Emerald Stay',
    errors: null,
    formData: null
  });
});

// Handle simulation calculation
router.post('/simulate', [
  body('purchasePrice')
    .notEmpty().withMessage('Purchase price is required')
    .isFloat({ min: 1 }).withMessage('Purchase price must be a positive number')
    .toFloat(),
  body('monthlyRent')
    .notEmpty().withMessage('Monthly rent is required')
    .isFloat({ min: 1 }).withMessage('Monthly rent must be a positive number')
    .toFloat(),
  body('annualRentalFee')
    .notEmpty().withMessage('Annual rental fee is required')
    .isFloat({ min: 0 }).withMessage('Annual rental fee must be a non-negative number')
    .toFloat(),
  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail()
], async (req, res) => {
  // Validate input
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).render('index', {
      title: 'Net Yield Return Simulator - Emerald Stay',
      errors: errors.array(),
      formData: req.body
    });
  }

  try {
    const { purchasePrice, monthlyRent, annualRentalFee, email } = req.body;

    // Calculate yield
    const calculations = Simulation.calculateYield(
      purchasePrice,
      monthlyRent,
      annualRentalFee
    );

    // Get ML prediction
    let mlPrediction = null;
    if (predictor) {
      mlPrediction = predictor.predict(purchasePrice, monthlyRent, annualRentalFee);
    }

    // Create simulation record
    const simulation = new Simulation({
      purchasePrice,
      monthlyRent,
      annualRentalFee,
      email,
      calculations,
      mlPrediction,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    });

    await simulation.save();

    // Render results page
    res.render('results', {
      title: 'Your Yield Simulation Results - Emerald Stay',
      simulation,
      calculations,
      mlPrediction,
      formData: req.body
    });

  } catch (error) {
    console.error('Simulation error:', error);
    res.status(500).render('error', {
      title: 'Error - Emerald Stay',
      error: {
        message: 'An error occurred while processing your simulation. Please try again.',
        stack: process.env.NODE_ENV === 'development' ? error.stack : ''
      }
    });
  }
});

// API endpoint for AJAX requests
router.post('/api/simulate', [
  body('purchasePrice').isFloat({ min: 1 }).toFloat(),
  body('monthlyRent').isFloat({ min: 1 }).toFloat(),
  body('annualRentalFee').isFloat({ min: 0 }).toFloat(),
  body('email').isEmail().normalizeEmail()
], async (req, res) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  try {
    const { purchasePrice, monthlyRent, annualRentalFee, email } = req.body;

    const calculations = Simulation.calculateYield(
      purchasePrice,
      monthlyRent,
      annualRentalFee
    );

    let mlPrediction = null;
    if (predictor) {
      mlPrediction = predictor.predict(purchasePrice, monthlyRent, annualRentalFee);
    }

    const simulation = new Simulation({
      purchasePrice,
      monthlyRent,
      annualRentalFee,
      email,
      calculations,
      mlPrediction,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    });

    await simulation.save();

    res.json({
      success: true,
      data: {
        simulationId: simulation._id,
        calculations,
        mlPrediction
      }
    });

  } catch (error) {
    console.error('API simulation error:', error);
    res.status(500).json({
      success: false,
      error: 'An error occurred while processing your simulation'
    });
  }
});

module.exports = router;

