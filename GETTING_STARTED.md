# 🚀 Getting Started with Emerald Stay Net Yield Simulator

Welcome! This guide will help you understand and run the application.

---

## 📋 What is This?

The **Emerald Stay Net Yield Simulator** is a web application that helps property investors calculate their potential rental returns over 3 years.

### What It Does

**For Property Investors:**
- Enter property details (price, rent, fees)
- Get instant 3-year yield calculations
- View AI-powered predictions
- See beautiful charts and breakdowns
- Print or save results

**For Administrators:**
- View all user simulations
- Filter and search data
- Export reports
- Analyze trends and statistics

---

## ⚡ 3-Minute Setup

### Option 1: Docker (Easiest)

```bash
# Make sure Docker is installed and running
docker --version

# Navigate to project
cd /home/elysium

# Start everything
docker-compose up -d

# Wait 30 seconds, then open browser to:
# http://localhost:3000
```

### Option 2: Without Docker

```bash
# Make sure Node.js 20+ and MongoDB are installed
node --version
mongod --version

# Install dependencies
npm install

# Start the app
npm start

# Open browser to:
# http://localhost:3000
```

---

## 🎓 How to Use

### As an Investor

1. **Open the simulator**: http://localhost:3000

2. **Fill in your property details**:
   ```
   Purchase Price: 250000  (euros)
   Monthly Rent: 1500      (euros)
   Annual Fee: 500         (euros, for taxes/insurance)
   Email: your@email.com
   ```

3. **Click "Calculate My Returns"**

4. **View your results**:
   - Monthly and annual income for each year
   - Net yield percentages
   - 3-year ROI
   - AI predictions
   - Interactive charts

5. **Print or save** the results

### As an Administrator

1. **Navigate to back office**: http://localhost:3000/backoffice/login

2. **Enter password**: `admin123` (default)

3. **View dashboard**:
   - All simulations
   - Statistics
   - Search by email
   - Filter by date

4. **Export data**: Click "Export JSON" to download all data

---

## 🧮 Understanding the Calculations

### Commission Structure

The simulator uses a tiered commission structure:
- **Year 1**: 30% management commission
- **Year 2**: 25% management commission
- **Year 3**: 20% management commission

### Example Calculation

**Your Input:**
- Purchase Price: €250,000
- Monthly Rent: €1,500
- Annual Fee: €500

**Year 1 Calculation:**
```
Annual Rent = €1,500 × 12 = €18,000
Commission (30%) = €18,000 × 0.30 = €5,400
Total Costs = €5,400 + €500 = €5,900
Net Income = €18,000 - €5,900 = €12,100
Net Yield = (€12,100 / €250,000) × 100 = 4.84%
```

**Year 2** (25% commission): €13,900 net, 5.56% yield  
**Year 3** (20% commission): €15,700 net, 6.28% yield

**3-Year Total**: €41,700 net income, 16.68% ROI

---

## 🎨 Features Overview

### Frontend (Public)
- ✅ Beautiful, responsive design
- ✅ Real-time form validation
- ✅ Interactive charts (Chart.js)
- ✅ Print-friendly results
- ✅ Mobile-optimized

### Back Office (Admin)
- ✅ Secure authentication
- ✅ View all simulations
- ✅ Advanced filtering
- ✅ Statistics dashboard
- ✅ Export functionality
- ✅ Detailed views

### Technical
- ✅ Node.js + Express backend
- ✅ MongoDB database
- ✅ EJS templating
- ✅ Bootstrap 5 UI
- ✅ Docker containerization
- ✅ ML predictions

---

## 📁 Project Files

```
elysium/
├── index.js                    # Main server
├── package.json               # Dependencies
├── docker-compose.yml         # Docker setup
│
├── routes/                    # Application routes
│   ├── simulator.js           # Public simulator
│   └── backoffice.js          # Admin panel
│
├── models/                    # Database models
│   └── Simulation.js          # Calculation logic
│
├── views/                     # HTML templates
│   ├── index.ejs              # Homepage
│   ├── results.ejs            # Results page
│   ├── backoffice.ejs         # Admin dashboard
│   └── ...                    # Other pages
│
├── public/                    # Static files
│   ├── css/style.css          # Styles
│   └── js/main.js             # Frontend JS
│
├── utils/                     # Utilities
│   └── mlPredictor.js         # AI predictions
│
├── data/                      # Dataset location
│   └── rental_data.csv        # (optional)
│
└── Documentation/
    ├── README.md              # Full documentation
    ├── QUICKSTART.md          # Quick start guide
    ├── DEPLOYMENT.md          # Deploy instructions
    ├── CONTRIBUTING.md        # Developer guide
    └── PROJECT_SUMMARY.md     # Project overview
```

---

## 🔧 Configuration

### Environment Variables

Edit the `.env` file (or create one from `.env.example`):

```env
# Application
NODE_ENV=production
PORT=3000

# Database
MONGODB_URI=mongodb://mongodb:27017/emeraldstay

# Security
ADMIN_PASSWORD=admin123        # CHANGE THIS!
SESSION_SECRET=random-string   # CHANGE THIS!
```

### Changing the Admin Password

1. Edit `.env` file
2. Change `ADMIN_PASSWORD=your-new-password`
3. Restart the application:
   ```bash
   docker-compose restart app
   ```

### Changing the Port

1. Edit `.env` file: `PORT=8080`
2. Edit `docker-compose.yml`:
   ```yaml
   ports:
     - "8080:8080"
   ```
3. Restart: `docker-compose restart`

---

## 🐛 Troubleshooting

### App Won't Start

**Check if port 3000 is in use:**
```bash
# Linux/Mac
lsof -i :3000

# Windows
netstat -ano | findstr :3000
```

**Solution**: Kill the process or change the port

### Database Connection Error

**Check if MongoDB is running:**
```bash
docker-compose ps
```

**You should see:**
```
NAME                    STATUS
emerald-stay-mongodb    Up
emerald-stay-app        Up
```

**If not running:**
```bash
docker-compose restart
```

### Page Shows Error

**Check application logs:**
```bash
docker-compose logs -f app
```

Look for error messages and check:
- Environment variables are set correctly
- MongoDB is connected
- No syntax errors in code

### Form Validation Fails

Make sure:
- All fields are filled
- Purchase price is a positive number (no commas)
- Monthly rent is positive
- Annual fee is zero or positive
- Email is in valid format (user@domain.com)

---

## 📊 Testing the Application

### Test Case 1: Standard Property

**Input:**
- Purchase Price: `250000`
- Monthly Rent: `1500`
- Annual Fee: `500`
- Email: `test@example.com`

**Expected Results:**
- Year 1 Net Income: €12,100 (4.84%)
- Year 2 Net Income: €13,900 (5.56%)
- Year 3 Net Income: €15,700 (6.28%)
- 3-Year ROI: 16.68%

### Test Case 2: High-Value Property

**Input:**
- Purchase Price: `500000`
- Monthly Rent: `3000`
- Annual Fee: `1000`

**Expected Results:**
- Year 1 Net Income: €24,200 (4.84%)
- Higher monthly income, similar yield percentage

### Test Case 3: Back Office

1. Go to: http://localhost:3000/backoffice/login
2. Password: `admin123`
3. Should see dashboard with simulations
4. Try filtering by email
5. Click on a simulation to see details
6. Try exporting data

---

## 🎯 Key Features to Test

### Frontend Checklist
- [ ] Homepage loads correctly
- [ ] Form validates empty fields
- [ ] Form validates invalid email
- [ ] Calculation produces correct results
- [ ] Charts display on results page
- [ ] Page is responsive on mobile (resize browser)
- [ ] Print functionality works
- [ ] "New Simulation" button works

### Back Office Checklist
- [ ] Login page works
- [ ] Correct password grants access
- [ ] Dashboard shows statistics
- [ ] Simulations list displays
- [ ] Pagination works (if >20 simulations)
- [ ] Search by email works
- [ ] Date filtering works
- [ ] Detail view shows all data
- [ ] Export downloads JSON file
- [ ] Logout redirects to login

---

## 📚 Documentation Guide

**New to the project?** Start here:
1. **GETTING_STARTED.md** (this file) - Introduction
2. **QUICKSTART.md** - Fast 5-minute setup

**Ready to use?**
3. **README.md** - Complete documentation

**Want to deploy?**
4. **DEPLOYMENT.md** - Production deployment

**Want to contribute?**
5. **CONTRIBUTING.md** - Developer guide

**Need an overview?**
6. **PROJECT_SUMMARY.md** - Project details

---

## 🌟 Tips and Tricks

### Tip 1: Use Real Data
Download the actual dataset from the Google Drive link and place it in `data/rental_data.csv` for better ML predictions.

### Tip 2: Check Browser Console
Press F12 in your browser to see any frontend errors or warnings.

### Tip 3: Monitor Logs
Keep a terminal open with `docker-compose logs -f app` to see real-time application logs.

### Tip 4: Test Mobile View
In browser DevTools (F12), click the mobile icon and test at 375px width.

### Tip 5: Backup Your Data
Export simulations regularly from the back office as JSON for backup.

---

## 🚀 Next Steps

### For Users
1. Test the calculator with your property details
2. Compare different investment scenarios
3. Save or print your results
4. Contact Emerald Stay for professional advice

### For Administrators
1. Change the default password
2. Set up regular data backups
3. Monitor usage statistics
4. Export data for reporting

### For Developers
1. Read CONTRIBUTING.md for code guidelines
2. Understand the calculation logic in models/Simulation.js
3. Customize the UI in views/ and public/
4. Deploy to production (see DEPLOYMENT.md)

---

## 💡 Common Questions

**Q: Do I need the dataset for the app to work?**  
A: No, the app works without it. It will use mock data for ML predictions.

**Q: Can I change the commission rates?**  
A: Yes, edit `models/Simulation.js` and modify the `commissionRates` array.

**Q: How do I add more years to the calculation?**  
A: Extend the calculation logic in `models/Simulation.js` and update the views.

**Q: Can users create accounts?**  
A: Not currently, but this can be added. See CONTRIBUTING.md for guidance.

**Q: Is my data secure?**  
A: Yes, data is stored in MongoDB, validation is performed, and no sensitive data is exposed.

**Q: Can I export data?**  
A: Yes, administrators can export all data as JSON from the back office.

**Q: How accurate are the predictions?**  
A: The ML model provides estimates based on historical data. Real results may vary.

---

## 🆘 Getting Help

### Self-Help Resources
1. Check this guide and other documentation
2. Review application logs for errors
3. Check GitHub issues (if available)
4. Review the code comments

### Contact
- **Website**: https://emeraldstay.com
- **Email**: support@emeraldstay.com
- **Admin Dashboard**: http://localhost:3000/backoffice

---

## ✅ Verification Checklist

Before considering setup complete:

- [ ] Application starts without errors
- [ ] Homepage loads at http://localhost:3000
- [ ] Form accepts and validates input
- [ ] Calculation produces expected results
- [ ] Results page displays correctly
- [ ] Charts render properly
- [ ] Back office login works
- [ ] Dashboard shows data
- [ ] Export functionality works
- [ ] No errors in browser console (F12)
- [ ] No errors in application logs
- [ ] Mobile view works (resize browser)

---

## 🎉 You're Ready!

Congratulations! You now know how to:
- ✅ Run the application
- ✅ Create simulations
- ✅ Access the back office
- ✅ Troubleshoot issues
- ✅ Test the features
- ✅ Find documentation

**Start exploring the Emerald Stay Net Yield Simulator!**

For more detailed information, see:
- **Full Documentation**: [README.md](README.md)
- **Quick Start**: [QUICKSTART.md](QUICKSTART.md)
- **Deployment**: [DEPLOYMENT.md](DEPLOYMENT.md)

---

**Happy calculating! 🏠💚**

