const express = require('express');
const router = express.Router();
const Simulation = require('../models/Simulation');

// Simple authentication middleware (for production, use proper auth)
const authenticate = (req, res, next) => {
  const auth = req.headers.authorization || req.query.auth;
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  
  if (auth === `Bearer ${password}` || req.query.password === password) {
    next();
  } else {
    res.status(401).render('backoffice-login', {
      title: 'Back Office Login - Emerald Stay',
      error: req.query.auth ? 'Invalid password' : null
    });
  }
};

// Login page
router.get('/login', (req, res) => {
  res.render('backoffice-login', {
    title: 'Back Office Login - Emerald Stay',
    error: null
  });
});

// Dashboard - List all simulations
router.get('/', authenticate, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Filters
    const filter = {};
    if (req.query.email) {
      filter.email = new RegExp(req.query.email, 'i');
    }
    if (req.query.dateFrom) {
      filter.createdAt = { $gte: new Date(req.query.dateFrom) };
    }
    if (req.query.dateTo) {
      filter.createdAt = { ...filter.createdAt, $lte: new Date(req.query.dateTo) };
    }

    // Get simulations
    const simulations = await Simulation.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalCount = await Simulation.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / limit);

    // Calculate statistics
    const stats = await Simulation.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalSimulations: { $sum: 1 },
          avgPurchasePrice: { $avg: '$purchasePrice' },
          avgMonthlyRent: { $avg: '$monthlyRent' },
          avgYield: { $avg: '$calculations.threeYearSummary.averageYield' },
          uniqueEmails: { $addToSet: '$email' }
        }
      }
    ]);

    const statistics = stats[0] || {
      totalSimulations: 0,
      avgPurchasePrice: 0,
      avgMonthlyRent: 0,
      avgYield: 0,
      uniqueEmails: []
    };
    statistics.uniqueUsers = statistics.uniqueEmails ? statistics.uniqueEmails.length : 0;

    res.render('backoffice', {
      title: 'Back Office - Emerald Stay',
      simulations,
      statistics,
      currentPage: page,
      totalPages,
      totalCount,
      filters: req.query
    });

  } catch (error) {
    console.error('Backoffice error:', error);
    res.status(500).render('error', {
      title: 'Error - Emerald Stay',
      error: {
        message: 'An error occurred while loading the back office.',
        stack: process.env.NODE_ENV === 'development' ? error.stack : ''
      }
    });
  }
});

// View single simulation details
router.get('/simulation/:id', authenticate, async (req, res) => {
  try {
    const simulation = await Simulation.findById(req.params.id).lean();

    if (!simulation) {
      return res.status(404).render('404', {
        title: '404 - Simulation Not Found'
      });
    }

    res.render('backoffice-detail', {
      title: `Simulation Details - ${simulation.email}`,
      simulation
    });

  } catch (error) {
    console.error('Simulation detail error:', error);
    res.status(500).render('error', {
      title: 'Error - Emerald Stay',
      error: {
        message: 'An error occurred while loading the simulation.',
        stack: process.env.NODE_ENV === 'development' ? error.stack : ''
      }
    });
  }
});

// Export simulations as JSON
router.get('/export', authenticate, async (req, res) => {
  try {
    const filter = {};
    if (req.query.dateFrom) {
      filter.createdAt = { $gte: new Date(req.query.dateFrom) };
    }
    if (req.query.dateTo) {
      filter.createdAt = { ...filter.createdAt, $lte: new Date(req.query.dateTo) };
    }

    const simulations = await Simulation.find(filter).lean();

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=simulations-export.json');
    res.json(simulations);

  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Export failed' });
  }
});

// Delete simulation (soft delete)
router.delete('/simulation/:id', authenticate, async (req, res) => {
  try {
    const simulation = await Simulation.findByIdAndDelete(req.params.id);

    if (!simulation) {
      return res.status(404).json({ success: false, error: 'Simulation not found' });
    }

    res.json({ success: true, message: 'Simulation deleted successfully' });

  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ success: false, error: 'Delete failed' });
  }
});

module.exports = router;

