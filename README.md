# 🏠 Emerald Stay - Net Yield Return Simulator

A professional web application that calculates net yield and ROI for rental property investments over 3 years, featuring AI-powered predictions based on market data.

![Emerald Stay](https://img.shields.io/badge/Emerald-Stay-10b981)
![Node.js](https://img.shields.io/badge/Node.js-20.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)
![Docker](https://img.shields.io/badge/Docker-Compose-blue)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📋 Overview

The Net Yield Return Simulator helps property investors understand their potential returns by calculating:
- **Monthly and annual net income** for 3 years
- **Net yield percentages** with tiered management commissions
- **3-year ROI** projections
- **AI-powered predictions** based on historical market data

### Key Features

✅ **Accurate Financial Calculations**
- Year 1: 30% management commission
- Year 2: 25% management commission  
- Year 3+: 20% management commission
- Accounts for annual rental fees and other costs

✅ **AI/ML Predictions**
- Machine learning model trained on real estate data
- Confidence scoring for predictions
- Factor analysis for investment insights

✅ **Beautiful, Responsive UI**
- Based on Emerald Stay's visual identity
- Fully responsive mobile design
- Bootstrap 5 components
- Interactive charts and visualizations

✅ **Comprehensive Back Office**
- View all simulations
- Filter and search functionality
- Export data as JSON
- Detailed analytics and statistics

✅ **Production Ready**
- Docker containerization
- MongoDB database
- Input validation and error handling
- Security best practices

---

## 🚀 Quick Start

### Prerequisites

- **Docker** and **Docker Compose** installed
- **Git** for cloning the repository
- **Node.js 20.x** (if running without Docker)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd elysium
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration if needed
```

3. **Add the dataset (optional)**

Download the rental data CSV from:
https://drive.google.com/file/d/17zwQBXYvawGyM48jyVRSCrlXRubQ3Oa3/view?usp=drive_link

Save it as `data/rental_data.csv`. If not provided, the app will use mock data.

4. **Start with Docker Compose**
```bash
docker-compose up -d
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Back Office**: http://localhost:3000/backoffice

### Running Without Docker

```bash
# Install dependencies
npm install

# Make sure MongoDB is running locally
# Default connection: mongodb://localhost:27017/emeraldstay

# Start the application
npm start

# Or for development with auto-reload
npm run dev
```

---

## 📖 Usage Guide

### For Users (Frontend)

1. **Navigate to the simulator**: http://localhost:3000

2. **Enter property details**:
   - Purchase price (€)
   - Monthly rent (€)
   - Annual rental fee (€)
   - Email address

3. **View results**:
   - Detailed 3-year breakdown
   - Visual charts and graphs
   - AI-powered predictions
   - Printable report

### For Admins (Back Office)

1. **Navigate to**: http://localhost:3000/backoffice/login

2. **Login credentials**:
   - Default password: `admin123` (change in `.env`)

3. **Dashboard features**:
   - View all simulations
   - Search and filter by email, date range
   - View detailed simulation reports
   - Export data as JSON
   - Analytics and statistics

---

## 🏗️ Architecture

### Tech Stack

| Component | Technology |
|-----------|-----------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB 7.0 |
| **Templates** | EJS (Embedded JavaScript) |
| **Frontend** | Bootstrap 5, Chart.js |
| **Validation** | express-validator |
| **ML/AI** | ml-regression |
| **Containerization** | Docker, Docker Compose |

### Project Structure

```
elysium/
├── index.js                 # Main application entry point
├── package.json             # Node.js dependencies
├── docker-compose.yml       # Docker Compose configuration
├── Dockerfile              # Docker image definition
├── .env                    # Environment variables
├── models/
│   └── Simulation.js       # MongoDB schema and calculations
├── routes/
│   ├── simulator.js        # Frontend routes
│   └── backoffice.js       # Admin routes
├── views/
│   ├── index.ejs           # Simulator form
│   ├── results.ejs         # Results page
│   ├── backoffice.ejs      # Admin dashboard
│   ├── backoffice-login.ejs
│   ├── backoffice-detail.ejs
│   ├── 404.ejs
│   └── error.ejs
├── public/
│   ├── css/
│   │   └── style.css       # Custom styles
│   └── js/
│       └── main.js         # Frontend JavaScript
├── utils/
│   └── mlPredictor.js      # ML prediction engine
├── data/
│   └── rental_data.csv     # Training dataset (optional)
├── README.md               # This file
└── CONTRIBUTING.md         # AI contribution guide
```

---

## 💡 Calculation Logic

### Net Yield Formula

```javascript
// For each year:
annualRent = monthlyRent × 12
managementCommission = annualRent × commissionRate
totalCosts = managementCommission + annualRentalFee
annualNetIncome = annualRent - totalCosts
netYield = (annualNetIncome / purchasePrice) × 100

// Commission rates by year:
// Year 1: 30%
// Year 2: 25%
// Year 3: 20%
```

### 3-Year ROI

```javascript
totalNetIncome = year1Income + year2Income + year3Income
roi = (totalNetIncome / purchasePrice) × 100
```

### ML Prediction

The machine learning model uses polynomial regression to predict yields based on:
- Purchase price (normalized)
- Monthly rent (normalized)
- Price-to-rent ratio
- Historical market data

The model provides:
- **Predicted yield**: Expected return percentage
- **Confidence score**: How confident the model is (0-1)
- **Key factors**: Analysis of investment metrics

---

## 🔧 Configuration

### Environment Variables

Edit `.env` file:

```env
# Application
NODE_ENV=production          # development | production
PORT=3000                    # Server port

# Database
MONGODB_URI=mongodb://mongodb:27017/emeraldstay

# Security
SESSION_SECRET=your-secret-key-here
ADMIN_PASSWORD=admin123      # Back office password
```

### Docker Configuration

The `docker-compose.yml` file sets up:
- **App container**: Node.js application
- **MongoDB container**: Database with persistent volume
- **Networking**: Internal Docker network
- **Volumes**: Data persistence

To rebuild after changes:
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

---

## 📊 API Endpoints

### Frontend Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Simulator form |
| POST | `/simulate` | Calculate and save simulation |
| POST | `/api/simulate` | JSON API for calculations |

### Back Office Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/backoffice/login` | Admin login page |
| GET | `/backoffice` | Dashboard (requires auth) |
| GET | `/backoffice/simulation/:id` | View single simulation |
| GET | `/backoffice/export` | Export all data as JSON |
| DELETE | `/backoffice/simulation/:id` | Delete simulation |

---

## 🎨 Design System

The application follows Emerald Stay's visual identity:

### Colors

```css
--primary-color: #10b981   /* Emerald green */
--secondary-color: #059669  /* Darker emerald */
--dark-color: #1f2937      /* Dark gray */
--text-color: #374151      /* Medium gray */
--success-color: #10b981   /* Green */
--warning-color: #f59e0b   /* Amber */
--danger-color: #ef4444    /* Red */
--info-color: #3b82f6      /* Blue */
```

### Typography

- **Font Family**: Poppins (Google Fonts)
- **Headings**: 600-700 weight
- **Body**: 400 weight
- **Labels**: 500 weight

---

## 🧪 Testing

### Manual Testing Checklist

**Frontend:**
- [ ] Form validation (empty fields, invalid email)
- [ ] Calculation accuracy
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Charts rendering correctly
- [ ] Print functionality

**Back Office:**
- [ ] Authentication working
- [ ] Simulations list displaying
- [ ] Filters and search working
- [ ] Detail view showing correct data
- [ ] Export functionality
- [ ] Delete functionality

### Example Test Case

```javascript
// Input
purchasePrice = 250000
monthlyRent = 1500
annualRentalFee = 500
email = "test@example.com"

// Expected Output (Year 1)
annualRent = 18000
managementCommission = 5400 (30%)
totalCosts = 5900
annualNetIncome = 12100
netYield = 4.84%
```

---

## 🚢 Deployment

### Docker Production Deployment

1. **Build the image**
```bash
docker build -t emerald-stay-simulator .
```

2. **Run with production settings**
```bash
docker-compose -f docker-compose.yml up -d
```

3. **Check logs**
```bash
docker-compose logs -f app
```

### Environment Setup

For production deployment:
1. Change `ADMIN_PASSWORD` to a strong password
2. Set `SESSION_SECRET` to a random string
3. Configure `MONGODB_URI` for your MongoDB instance
4. Set `NODE_ENV=production`
5. Consider using nginx as reverse proxy
6. Enable HTTPS/SSL
7. Set up monitoring and logging

### Hosting Recommendations

- **Heroku**: Easy deployment with add-ons
- **DigitalOcean**: Docker droplet or App Platform
- **AWS**: ECS/EKS for containers, DocumentDB for MongoDB
- **Railway**: Simple Docker deployments
- **Render**: Free tier available with Docker support

---

## 📝 Database Schema

### Simulation Collection

```javascript
{
  _id: ObjectId,
  purchasePrice: Number,
  monthlyRent: Number,
  annualRentalFee: Number,
  email: String,
  calculations: {
    year1: { monthlyNetIncome, annualNetIncome, netYield, managementCommission, totalCosts },
    year2: { ... },
    year3: { ... },
    threeYearSummary: { totalNetIncome, averageYield, roi }
  },
  mlPrediction: {
    predictedYield: Number,
    confidenceScore: Number,
    factors: Map
  },
  ipAddress: String,
  userAgent: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed contribution guidelines, especially for AI-assisted development.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Support

For support, questions, or feature requests:
- **Email**: support@emeraldstay.com
- **Website**: https://emeraldstay.com
- **Issues**: Use the GitHub issue tracker

---

## 🙏 Acknowledgments

- **Emerald Stay** for the project requirements
- **Bootstrap** for the UI framework
- **Chart.js** for beautiful visualizations
- **MongoDB** for the database solution
- **Express.js** community for excellent documentation

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3/)
- [EJS Documentation](https://ejs.co/)
- [Docker Documentation](https://docs.docker.com/)

---

**Built with ❤️ for Emerald Stay**

