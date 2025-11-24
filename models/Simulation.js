const mongoose = require('mongoose');

const simulationSchema = new mongoose.Schema({
  // Input data
  purchasePrice: {
    type: Number,
    required: true,
    min: 0
  },
  monthlyRent: {
    type: Number,
    required: true,
    min: 0
  },
  annualRentalFee: {
    type: Number,
    required: true,
    min: 0
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
  },
  
  // Calculated results
  calculations: {
    year1: {
      monthlyNetIncome: Number,
      annualNetIncome: Number,
      netYield: Number,
      managementCommission: Number,
      totalCosts: Number
    },
    year2: {
      monthlyNetIncome: Number,
      annualNetIncome: Number,
      netYield: Number,
      managementCommission: Number,
      totalCosts: Number
    },
    year3: {
      monthlyNetIncome: Number,
      annualNetIncome: Number,
      netYield: Number,
      managementCommission: Number,
      totalCosts: Number
    },
    threeYearSummary: {
      totalNetIncome: Number,
      averageYield: Number,
      roi: Number
    }
  },
  
  // ML Prediction (optional)
  mlPrediction: {
    predictedYield: Number,
    confidenceScore: Number,
    factors: {
      type: Map,
      of: Number
    }
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  ipAddress: String,
  userAgent: String
}, {
  timestamps: true
});

// Index for efficient queries
simulationSchema.index({ email: 1 });
simulationSchema.index({ createdAt: -1 });

// Virtual for ROI percentage
simulationSchema.virtual('totalROI').get(function() {
  if (this.calculations && this.calculations.threeYearSummary) {
    return this.calculations.threeYearSummary.roi;
  }
  return 0;
});

// Method to calculate yields
simulationSchema.statics.calculateYield = function(purchasePrice, monthlyRent, annualRentalFee) {
  const commissionRates = [0.30, 0.25, 0.20]; // 30%, 25%, 20% for years 1, 2, 3
  const calculations = {
    year1: {},
    year2: {},
    year3: {},
    threeYearSummary: {}
  };
  
  let totalNetIncome = 0;
  let totalYield = 0;
  
  commissionRates.forEach((rate, index) => {
    const yearKey = `year${index + 1}`;
    const annualRent = monthlyRent * 12;
    const managementCommission = annualRent * rate;
    const totalCosts = managementCommission + annualRentalFee;
    const annualNetIncome = annualRent - totalCosts;
    const monthlyNetIncome = annualNetIncome / 12;
    const netYield = (annualNetIncome / purchasePrice) * 100;
    
    calculations[yearKey] = {
      monthlyNetIncome: Math.round(monthlyNetIncome * 100) / 100,
      annualNetIncome: Math.round(annualNetIncome * 100) / 100,
      netYield: Math.round(netYield * 100) / 100,
      managementCommission: Math.round(managementCommission * 100) / 100,
      totalCosts: Math.round(totalCosts * 100) / 100
    };
    
    totalNetIncome += annualNetIncome;
    totalYield += netYield;
  });
  
  calculations.threeYearSummary = {
    totalNetIncome: Math.round(totalNetIncome * 100) / 100,
    averageYield: Math.round((totalYield / 3) * 100) / 100,
    roi: Math.round((totalNetIncome / purchasePrice) * 10000) / 100
  };
  
  return calculations;
};

const Simulation = mongoose.model('Simulation', simulationSchema);

module.exports = Simulation;

