# ⚡ Quick Start Guide

Get the Emerald Stay Net Yield Simulator running in under 5 minutes!

---

## 🚀 Fastest Way (Docker)

### Prerequisites
- Docker and Docker Compose installed
- That's it! ✨

### Steps

```bash
# 1. Navigate to project directory
cd /home/elysium

# 2. Start everything
docker-compose up -d

# 3. Wait ~30 seconds for MongoDB to initialize

# 4. Open your browser
# http://localhost:3000
```

**Default Admin Password**: `admin123`  
**Back Office URL**: http://localhost:3000/backoffice

---

## 💻 Without Docker

### Prerequisites
- Node.js 20.x
- MongoDB running locally

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start MongoDB (if not running)
# macOS/Linux:
sudo systemctl start mongodb
# or
brew services start mongodb-community

# Windows:
net start MongoDB

# 3. Start the application
npm start

# 4. Open browser
# http://localhost:3000
```

---

## 🧪 Test the Application

### Create a Simulation

1. Go to http://localhost:3000
2. Fill in the form:
   - **Purchase Price**: 250000
   - **Monthly Rent**: 1500
   - **Annual Rental Fee**: 500
   - **Email**: test@example.com
3. Click "Calculate My Returns"
4. View your results!

### Access Back Office

1. Go to http://localhost:3000/backoffice/login
2. Enter password: `admin123`
3. View all simulations and statistics

---

## 📊 Expected Results (Test Data)

For the test input above:

**Year 1** (30% commission):
- Monthly Net Income: €1,008.33
- Annual Net Income: €12,100
- Net Yield: 4.84%

**Year 2** (25% commission):
- Monthly Net Income: €1,158.33
- Annual Net Income: €13,900
- Net Yield: 5.56%

**Year 3** (20% commission):
- Monthly Net Income: €1,308.33
- Annual Net Income: €15,700
- Net Yield: 6.28%

**3-Year Summary**:
- Total Net Income: €41,700
- Average Yield: 5.56%
- 3-Year ROI: 16.68%

---

## 🔧 Configuration

### Change Admin Password

Edit `.env` file:
```env
ADMIN_PASSWORD=your-new-password
```

Restart the application:
```bash
docker-compose restart app
# or
npm start
```

### Change Port

Edit `.env` file:
```env
PORT=8080
```

Update `docker-compose.yml`:
```yaml
ports:
  - "8080:8080"
```

---

## 📁 Project Structure (Quick Reference)

```
elysium/
├── index.js              # Main server file
├── routes/
│   ├── simulator.js      # Frontend routes
│   └── backoffice.js     # Admin routes
├── models/
│   └── Simulation.js     # Database model
├── views/               # EJS templates
├── public/              # Static files (CSS, JS)
├── utils/
│   └── mlPredictor.js   # ML prediction engine
└── data/                # Dataset location
```

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

**Solution 1 - Kill the process:**
```bash
# Find process
lsof -i :3000
# Kill it
kill -9 <PID>
```

**Solution 2 - Change port:**
Edit `.env` and set `PORT=3001`

### MongoDB Connection Error

**Check if MongoDB is running:**
```bash
docker-compose ps
# Should show mongodb as "Up"

# View logs
docker-compose logs mongodb
```

**Restart MongoDB:**
```bash
docker-compose restart mongodb
```

### Page Not Loading

**Check application logs:**
```bash
# Docker
docker-compose logs -f app

# Without Docker
# Check terminal where you ran npm start
```

**Restart the app:**
```bash
# Docker
docker-compose restart app

# Without Docker
# Ctrl+C and run npm start again
```

### Calculation Results Are Wrong

This usually means there's a typo in the input. Make sure:
- Purchase price has no commas (use 250000 not 250,000)
- Values are positive numbers
- Email is valid format

---

## 📚 Next Steps

Once everything is running:

1. **Read the full documentation**: [README.md](README.md)
2. **Learn about deployment**: [DEPLOYMENT.md](DEPLOYMENT.md)
3. **Contributing guidelines**: [CONTRIBUTING.md](CONTRIBUTING.md)
4. **Add the real dataset**: Place CSV in `data/rental_data.csv`
5. **Customize the design**: Edit `public/css/style.css`
6. **Change branding**: Update colors and text in views

---

## ✅ Verification Checklist

Make sure everything works:

- [ ] Homepage loads (http://localhost:3000)
- [ ] Form accepts input and validates
- [ ] Simulation calculates and shows results
- [ ] Charts display on results page
- [ ] Back office login works
- [ ] Dashboard shows simulations
- [ ] Mobile responsive (resize browser)
- [ ] No errors in browser console (F12)
- [ ] No errors in application logs

---

## 🎉 You're All Set!

The application is now running. Here's what you can do:

### For End Users
- Create property simulations
- View detailed 3-year projections
- Get AI-powered predictions
- Print or save results

### For Administrators
- View all simulations
- Analyze user data
- Export data for reporting
- Monitor system usage

### For Developers
- Modify calculations in `models/Simulation.js`
- Customize UI in `views/*.ejs`
- Add features in `routes/*.js`
- Deploy to production (see DEPLOYMENT.md)

---

## 💡 Tips

**Tip 1**: Use browser DevTools (F12) to debug frontend issues

**Tip 2**: Check `docker-compose logs -f` for real-time logs

**Tip 3**: Test mobile view in browser by resizing to ~375px width

**Tip 4**: Use Postman or curl to test the API endpoint `/api/simulate`

**Tip 5**: MongoDB data persists in Docker volume, survives restarts

---

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Read the full [README.md](README.md)
3. Check application logs for errors
4. Review [CONTRIBUTING.md](CONTRIBUTING.md) for code details
5. Contact: support@emeraldstay.com

---

**Happy simulating! 🏠💚**

