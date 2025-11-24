# 🚀 Deployment Guide

This guide provides step-by-step instructions for deploying the Emerald Stay Net Yield Simulator.

---

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backups configured
- [ ] SSL/HTTPS certificates ready
- [ ] Admin password changed from default
- [ ] Session secret set to strong random value
- [ ] Dataset added (or using mock data)
- [ ] Error monitoring set up
- [ ] Logs configured

---

## 🐳 Docker Deployment (Recommended)

### Local Docker Deployment

```bash
# Clone the repository
git clone <your-repo-url>
cd elysium

# Configure environment
cp .env.example .env
nano .env  # Edit with your settings

# Start services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Production Docker Deployment

1. **Build production image**
```bash
docker build -t emeraldstay/yield-simulator:latest .
```

2. **Push to registry (optional)**
```bash
docker tag emeraldstay/yield-simulator:latest registry.example.com/emeraldstay/yield-simulator:latest
docker push registry.example.com/emeraldstay/yield-simulator:latest
```

3. **Deploy on server**
```bash
# On your production server
docker pull emeraldstay/yield-simulator:latest
docker-compose -f docker-compose.prod.yml up -d
```

---

## ☁️ Cloud Platform Deployments

### Heroku

1. **Install Heroku CLI**
```bash
npm install -g heroku
heroku login
```

2. **Create app**
```bash
heroku create emeraldstay-simulator
```

3. **Add MongoDB**
```bash
heroku addons:create mongolab:sandbox
```

4. **Set environment variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set ADMIN_PASSWORD=your-secure-password
heroku config:set SESSION_SECRET=your-random-secret
```

5. **Deploy**
```bash
git push heroku main
heroku open
```

### Railway.app

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
railway login
```

2. **Initialize project**
```bash
railway init
```

3. **Add MongoDB plugin**
```bash
railway add mongodb
```

4. **Deploy**
```bash
railway up
```

### DigitalOcean App Platform

1. **Connect GitHub repository** via DigitalOcean dashboard

2. **Configure build settings:**
   - Build Command: `npm install`
   - Run Command: `npm start`
   - Environment: Node.js

3. **Add MongoDB component** from DigitalOcean Managed Databases

4. **Set environment variables** in app settings

5. **Deploy** - automatic on git push

### AWS Elastic Beanstalk

1. **Install EB CLI**
```bash
pip install awsebcli
```

2. **Initialize**
```bash
eb init emeraldstay-simulator --platform node.js --region us-east-1
```

3. **Create environment**
```bash
eb create production
```

4. **Set environment variables**
```bash
eb setenv NODE_ENV=production MONGODB_URI=your-mongodb-uri ADMIN_PASSWORD=secure-password
```

5. **Deploy**
```bash
eb deploy
```

---

## 🗄️ Database Setup

### MongoDB Atlas (Cloud)

1. **Create cluster** at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Get connection string**
```
mongodb+srv://username:password@cluster.mongodb.net/emeraldstay
```

3. **Whitelist IP addresses** in Atlas dashboard

4. **Update environment variable**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/emeraldstay
```

### Self-Hosted MongoDB

```bash
# Install MongoDB
sudo apt-get install mongodb

# Start service
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Create database and user
mongo
> use emeraldstay
> db.createUser({
    user: "emeraldstay",
    pwd: "secure-password",
    roles: [{role: "readWrite", db: "emeraldstay"}]
  })

# Update connection string
MONGODB_URI=mongodb://emeraldstay:secure-password@localhost:27017/emeraldstay
```

---

## 🔒 Security Hardening

### 1. Environment Variables

Never commit sensitive data. Use environment variables:

```env
# Production .env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://...
SESSION_SECRET=<generate-with: openssl rand -base64 32>
ADMIN_PASSWORD=<strong-password>
```

### 2. HTTPS/SSL

**With nginx reverse proxy:**

```nginx
server {
    listen 80;
    server_name emeraldstay.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name emeraldstay.com;
    
    ssl_certificate /etc/letsencrypt/live/emeraldstay.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/emeraldstay.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Get SSL certificate (Let's Encrypt):**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d emeraldstay.com -d www.emeraldstay.com
```

### 3. Rate Limiting

Add to `index.js`:

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 4. Helmet.js (Security Headers)

```bash
npm install helmet
```

```javascript
const helmet = require('helmet');
app.use(helmet());
```

### 5. MongoDB Security

- Enable authentication
- Use strong passwords
- Restrict network access
- Regular backups
- Keep MongoDB updated

---

## 📊 Monitoring and Logging

### PM2 Process Manager

```bash
# Install PM2
npm install -g pm2

# Start app
pm2 start index.js --name emeraldstay

# Auto-restart on reboot
pm2 startup
pm2 save

# Monitor
pm2 monit

# Logs
pm2 logs emeraldstay

# Restart
pm2 restart emeraldstay
```

### Winston Logger

```bash
npm install winston
```

```javascript
// utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

module.exports = logger;
```

### Error Tracking (Sentry)

```bash
npm install @sentry/node
```

```javascript
const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});

app.use(Sentry.Handlers.errorHandler());
```

---

## 🔄 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '20'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Deploy to server
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.SSH_KEY }}
        script: |
          cd /var/www/emeraldstay
          git pull origin main
          npm install
          pm2 restart emeraldstay
```

---

## 🔧 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Find process using port 3000
lsof -i :3000
# Or
netstat -ano | findstr :3000

# Kill process
kill -9 <PID>
```

**MongoDB connection failed:**
```bash
# Check MongoDB is running
sudo systemctl status mongodb

# Check connection string
echo $MONGODB_URI

# Test connection
mongo $MONGODB_URI
```

**npm install fails:**
```bash
# Clear cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Docker container won't start:**
```bash
# Check logs
docker-compose logs app

# Rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

---

## 📈 Performance Optimization

### 1. Enable Compression

```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Cache Static Assets

```javascript
app.use(express.static('public', {
  maxAge: '1d',
  etag: true
}));
```

### 3. MongoDB Indexes

```javascript
// In models/Simulation.js
simulationSchema.index({ email: 1 });
simulationSchema.index({ createdAt: -1 });
simulationSchema.index({ 'calculations.threeYearSummary.averageYield': 1 });
```

### 4. Connection Pooling

```javascript
mongoose.connect(MONGODB_URI, {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000
});
```

---

## 🗂️ Backup Strategy

### Database Backups

**Manual backup:**
```bash
mongodump --uri="$MONGODB_URI" --out=/backups/$(date +%Y%m%d)
```

**Automated daily backups (cron):**
```bash
# Edit crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * mongodump --uri="$MONGODB_URI" --out=/backups/$(date +\%Y\%m\%d) && find /backups -type d -mtime +7 -exec rm -rf {} +
```

**Restore from backup:**
```bash
mongorestore --uri="$MONGODB_URI" /backups/20231125
```

### Application Backups

```bash
# Backup entire application
tar -czf emeraldstay-backup-$(date +%Y%m%d).tar.gz /var/www/emeraldstay

# Exclude node_modules
tar -czf emeraldstay-backup-$(date +%Y%m%d).tar.gz --exclude='node_modules' /var/www/emeraldstay
```

---

## 📱 Domain and DNS Setup

1. **Purchase domain** (e.g., from Namecheap, GoDaddy)

2. **Configure DNS records:**
```
Type    Name    Value               TTL
A       @       your.server.ip      3600
A       www     your.server.ip      3600
CNAME   api     your-domain.com     3600
```

3. **Update environment:**
```env
DOMAIN=emeraldstay.com
BASE_URL=https://emeraldstay.com
```

---

## ✅ Post-Deployment Checklist

- [ ] Application is accessible via domain
- [ ] HTTPS is working
- [ ] Database is connected and persisting data
- [ ] Back office login works
- [ ] Simulations are saved correctly
- [ ] Email validation is working
- [ ] Charts are rendering
- [ ] Mobile responsive design works
- [ ] 404 and error pages display correctly
- [ ] Monitoring is active
- [ ] Backups are configured
- [ ] Logs are being written
- [ ] Performance is acceptable (< 2s page load)

---

## 📞 Support

For deployment issues:
- Check logs: `docker-compose logs -f` or `pm2 logs`
- Review this document
- Check GitHub issues
- Contact: support@emeraldstay.com

---

**Good luck with your deployment! 🚀**

