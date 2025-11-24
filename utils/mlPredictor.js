const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { SimpleLinearRegression, PolynomialRegression } = require('ml-regression');

class YieldPredictor {
  constructor() {
    this.model = null;
    this.isTrained = false;
    this.features = [];
    this.targets = [];
  }

  /**
   * Load and parse CSV data
   * This is a placeholder implementation that would use the actual dataset
   */
  async loadData(csvPath) {
    return new Promise((resolve, reject) => {
      const results = [];
      
      // Check if file exists
      if (!fs.existsSync(csvPath)) {
        console.warn('Dataset not found, using mock data for ML predictions');
        // Use mock data for demonstration
        this.useMockData();
        resolve(true);
        return;
      }

      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
          this.parseData(results);
          resolve(true);
        })
        .on('error', (error) => {
          console.error('Error loading CSV:', error);
          this.useMockData();
          resolve(true);
        });
    });
  }

  /**
   * Use mock data for demonstration purposes
   */
  useMockData() {
    // Mock training data: [purchasePrice, monthlyRent, location_score] -> yield
    const mockData = [
      { purchasePrice: 200000, monthlyRent: 1500, yield: 6.5 },
      { purchasePrice: 300000, monthlyRent: 2000, yield: 5.8 },
      { purchasePrice: 150000, monthlyRent: 1200, yield: 7.2 },
      { purchasePrice: 400000, monthlyRent: 2500, yield: 5.2 },
      { purchasePrice: 250000, monthlyRent: 1800, yield: 6.1 },
      { purchasePrice: 180000, monthlyRent: 1400, yield: 6.8 },
      { purchasePrice: 350000, monthlyRent: 2300, yield: 5.6 },
      { purchasePrice: 220000, monthlyRent: 1650, yield: 6.4 },
      { purchasePrice: 280000, monthlyRent: 1950, yield: 5.9 },
      { purchasePrice: 320000, monthlyRent: 2100, yield: 5.5 }
    ];

    this.features = mockData.map(d => [d.purchasePrice / 100000, d.monthlyRent / 1000]);
    this.targets = mockData.map(d => d.yield);
    
    this.trainModel();
  }

  /**
   * Parse loaded data and extract features
   */
  parseData(data) {
    // This would parse the actual dataset structure
    // For now, using a generic approach
    data.forEach(row => {
      const purchasePrice = parseFloat(row.purchasePrice || row.price || 0);
      const monthlyRent = parseFloat(row.monthlyRent || row.rent || 0);
      const yield_ = parseFloat(row.yield || row.return || 0);

      if (purchasePrice > 0 && monthlyRent > 0 && yield_ > 0) {
        this.features.push([purchasePrice / 100000, monthlyRent / 1000]);
        this.targets.push(yield_);
      }
    });

    if (this.features.length === 0) {
      console.warn('No valid data found, using mock data');
      this.useMockData();
    } else {
      this.trainModel();
    }
  }

  /**
   * Train the prediction model
   */
  trainModel() {
    try {
      // Use polynomial regression for better fit
      const degree = 2;
      this.model = new PolynomialRegression(this.features, this.targets, degree);
      this.isTrained = true;
      console.log('✓ ML model trained successfully');
    } catch (error) {
      console.error('Error training model:', error);
      // Fallback to simple linear regression
      try {
        const x = this.features.map(f => f[0] + f[1]); // Simple feature combination
        this.model = new SimpleLinearRegression(x, this.targets);
        this.isTrained = true;
        console.log('✓ ML model trained with simple linear regression');
      } catch (err) {
        console.error('Failed to train any model:', err);
        this.isTrained = false;
      }
    }
  }

  /**
   * Predict yield based on input parameters
   */
  predict(purchasePrice, monthlyRent, annualRentalFee = 0) {
    if (!this.isTrained || !this.model) {
      return this.fallbackPrediction(purchasePrice, monthlyRent, annualRentalFee);
    }

    try {
      // Normalize inputs
      const features = [purchasePrice / 100000, monthlyRent / 1000];
      
      let predictedYield;
      if (this.model instanceof PolynomialRegression) {
        predictedYield = this.model.predict(features);
      } else {
        predictedYield = this.model.predict(features[0] + features[1]);
      }

      // Calculate confidence based on how close inputs are to training data
      const confidence = this.calculateConfidence(features);

      // Adjust prediction based on rental fees
      const feeImpact = (annualRentalFee / (monthlyRent * 12)) * predictedYield;
      const adjustedYield = predictedYield - (feeImpact * 0.5);

      return {
        predictedYield: Math.round(Math.max(0, adjustedYield) * 100) / 100,
        confidenceScore: Math.round(confidence * 100) / 100,
        factors: {
          priceToRentRatio: Math.round((purchasePrice / (monthlyRent * 12)) * 100) / 100,
          annualRentPercentage: Math.round((monthlyRent * 12 / purchasePrice) * 10000) / 100,
          feeImpact: Math.round(feeImpact * 100) / 100
        }
      };
    } catch (error) {
      console.error('Prediction error:', error);
      return this.fallbackPrediction(purchasePrice, monthlyRent, annualRentalFee);
    }
  }

  /**
   * Calculate confidence score based on feature similarity to training data
   */
  calculateConfidence(features) {
    if (this.features.length === 0) return 0.5;

    // Calculate distance to nearest training samples
    const distances = this.features.map(trainFeature => {
      return Math.sqrt(
        Math.pow(trainFeature[0] - features[0], 2) +
        Math.pow(trainFeature[1] - features[1], 2)
      );
    });

    const minDistance = Math.min(...distances);
    const avgDistance = distances.reduce((a, b) => a + b, 0) / distances.length;

    // Confidence inversely proportional to distance
    const confidence = Math.max(0.3, Math.min(0.95, 1 - (minDistance / avgDistance)));
    return confidence;
  }

  /**
   * Fallback prediction using simple formula
   */
  fallbackPrediction(purchasePrice, monthlyRent, annualRentalFee) {
    const annualRent = monthlyRent * 12;
    const grossYield = (annualRent / purchasePrice) * 100;
    const netYield = ((annualRent - annualRentalFee) / purchasePrice) * 100;

    return {
      predictedYield: Math.round(netYield * 100) / 100,
      confidenceScore: 0.6,
      factors: {
        grossYield: Math.round(grossYield * 100) / 100,
        netYield: Math.round(netYield * 100) / 100,
        feePercentage: Math.round((annualRentalFee / annualRent) * 10000) / 100
      }
    };
  }
}

// Singleton instance
let predictorInstance = null;

async function initializePredictor() {
  if (!predictorInstance) {
    predictorInstance = new YieldPredictor();
    const datasetPath = path.join(__dirname, '..', 'data', 'rental_data.csv');
    await predictorInstance.loadData(datasetPath);
  }
  return predictorInstance;
}

module.exports = { YieldPredictor, initializePredictor };

