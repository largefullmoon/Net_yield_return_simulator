# Contributing to Emerald Stay Net Yield Simulator

This document provides guidelines for contributing to this project, with a special focus on AI-assisted development.

---

## 🤖 AI Development Guidelines

This section is specifically designed for AI assistants (like Claude, ChatGPT, etc.) contributing to this codebase.

### Project Context

**Project Type**: Web application for rental property yield calculations  
**Tech Stack**: Node.js, Express.js, EJS, MongoDB, Bootstrap 5, Docker  
**Primary Goal**: Calculate and visualize 3-year net yield for rental properties  
**Key Features**: ML predictions, back-office dashboard, responsive design

### Architecture Overview

```
Frontend (EJS Templates) 
    ↓
Express Routes (simulator.js, backoffice.js)
    ↓
Business Logic (Simulation model, ML Predictor)
    ↓
MongoDB Database
```

### Code Style and Conventions

#### JavaScript/Node.js

```javascript
// ✅ GOOD - Use descriptive variable names
const annualNetIncome = annualRent - totalCosts;

// ❌ BAD - Avoid abbreviations
const ani = ar - tc;

// ✅ GOOD - Use async/await for promises
async function saveSimulation(data) {
  try {
    const simulation = new Simulation(data);
    await simulation.save();
  } catch (error) {
    console.error('Error saving simulation:', error);
    throw error;
  }
}

// ❌ BAD - Avoid callback hell
function saveSimulation(data, callback) {
  Simulation.create(data, function(err, sim) {
    if (err) callback(err);
    else callback(null, sim);
  });
}
```

#### CSS

```css
/* ✅ GOOD - Use CSS custom properties */
:root {
  --primary-color: #10b981;
}

.button-primary {
  background-color: var(--primary-color);
}

/* ✅ GOOD - BEM naming convention */
.card__header--active { }

/* ❌ BAD - Avoid !important unless absolutely necessary */
.button {
  color: red !important; /* Avoid this */
}
```

#### EJS Templates

```html
<!-- ✅ GOOD - Proper escaping -->
<h1><%= user.name %></h1>

<!-- ✅ GOOD - Conditionals -->
<% if (user.isAdmin) { %>
  <a href="/admin">Admin Panel</a>
<% } %>

<!-- ✅ GOOD - Loops -->
<% simulations.forEach(sim => { %>
  <div><%= sim.email %></div>
<% }); %>
```

---

## 🏗️ Project Structure

### Key Files and Their Purposes

| File | Purpose | When to Modify |
|------|---------|----------------|
| `index.js` | Main server entry point | Adding middleware, global error handling |
| `models/Simulation.js` | Database schema and calculations | Changing calculation logic, schema updates |
| `routes/simulator.js` | Frontend routes | Adding/modifying user-facing features |
| `routes/backoffice.js` | Admin routes | Adding/modifying admin features |
| `utils/mlPredictor.js` | ML prediction engine | Improving prediction algorithm |
| `views/*.ejs` | HTML templates | Changing UI/UX |
| `public/css/style.css` | Custom styles | Visual design changes |
| `public/js/main.js` | Frontend JavaScript | Client-side interactivity |

---

## 🔧 Common Tasks

### Adding a New Feature

1. **Identify the component layer**
   - Database? → Modify `models/`
   - Business logic? → Modify `routes/` or `utils/`
   - UI? → Modify `views/` and `public/`

2. **Make changes in order**
   - Bottom-up: Database → Logic → Routes → Views
   - This ensures dependencies are satisfied

3. **Test thoroughly**
   - Manual testing for UI changes
   - Check database persistence
   - Verify error handling

### Modifying Calculations

**Location**: `models/Simulation.js`

The calculation logic is in the static method `calculateYield`:

```javascript
simulationSchema.statics.calculateYield = function(purchasePrice, monthlyRent, annualRentalFee) {
  // Commission rates for years 1, 2, 3
  const commissionRates = [0.30, 0.25, 0.20];
  
  // Calculate for each year
  // Return structured data
}
```

**Important**: If you change this:
1. Update tests/examples in README.md
2. Update frontend displays in `views/results.ejs`
3. Update back-office displays in `views/backoffice-detail.ejs`

### Adding a New Route

**Example**: Adding a PDF export feature

```javascript
// In routes/simulator.js or routes/backoffice.js

router.get('/export-pdf/:id', authenticate, async (req, res) => {
  try {
    const simulation = await Simulation.findById(req.params.id);
    
    if (!simulation) {
      return res.status(404).send('Not found');
    }
    
    // Generate PDF logic here
    // Send response
    
  } catch (error) {
    console.error('PDF export error:', error);
    res.status(500).send('Export failed');
  }
});
```

### Modifying the UI

**For visual changes**:
1. Edit `public/css/style.css` for styling
2. Edit `views/*.ejs` for structure
3. Edit `public/js/main.js` for interactivity

**Color scheme** (maintain consistency):
- Primary: `#10b981` (Emerald green)
- Dark: `#1f2937`
- Success: `#10b981`
- Warning: `#f59e0b`
- Danger: `#ef4444`

---

## 🧪 Testing Strategy

### Manual Testing Checklist

Before committing changes:

**Functionality:**
- [ ] Form validation works (empty fields, invalid data)
- [ ] Calculations are accurate
- [ ] Database saves correctly
- [ ] Back office displays data properly
- [ ] Error handling works (try invalid inputs)

**UI/UX:**
- [ ] Responsive on mobile (375px width)
- [ ] Responsive on tablet (768px width)
- [ ] Responsive on desktop (1920px width)
- [ ] All buttons are clickable
- [ ] All links work
- [ ] Forms have proper validation messages

**Cross-browser:**
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if possible)

### Test with Sample Data

```javascript
// Test Case 1: Standard property
purchasePrice: 250000
monthlyRent: 1500
annualRentalFee: 500
email: test@example.com

// Expected Year 1:
// Annual Rent: 18,000
// Commission (30%): 5,400
// Net Income: 12,100
// Yield: 4.84%

// Test Case 2: High-value property
purchasePrice: 500000
monthlyRent: 3000
annualRentalFee: 1000

// Test Case 3: Edge case
purchasePrice: 1
monthlyRent: 1
annualRentalFee: 0
```

---

## 🐛 Debugging Tips

### Common Issues and Solutions

**Issue**: MongoDB connection fails
```javascript
// Check: Is MongoDB running?
docker-compose ps

// Check: Connection string correct?
console.log('MONGODB_URI:', process.env.MONGODB_URI);

// Solution: Restart MongoDB container
docker-compose restart mongodb
```

**Issue**: Calculation seems wrong
```javascript
// Debug by logging each step
console.log('Purchase Price:', purchasePrice);
console.log('Monthly Rent:', monthlyRent);
console.log('Annual Rent:', monthlyRent * 12);
console.log('Commission:', commission);
console.log('Net Income:', netIncome);
```

**Issue**: UI not updating
```bash
# Solution: Clear browser cache or hard reload
# Chrome/Edge: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
# Firefox: Ctrl+F5

# Check if CSS/JS files are cached
# Add version query string: /css/style.css?v=2
```

**Issue**: Docker container won't start
```bash
# Check logs
docker-compose logs app

# Rebuild container
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

---

## 📋 Code Review Checklist

When reviewing or generating code:

**Functionality:**
- [ ] Does it solve the intended problem?
- [ ] Are edge cases handled?
- [ ] Is error handling present?
- [ ] Are inputs validated?

**Code Quality:**
- [ ] Is the code readable?
- [ ] Are variables named descriptively?
- [ ] Is there unnecessary complexity?
- [ ] Are there comments where needed?

**Performance:**
- [ ] Are database queries optimized?
- [ ] Are there N+1 query problems?
- [ ] Is pagination used for large datasets?
- [ ] Are resources properly closed?

**Security:**
- [ ] Is user input sanitized?
- [ ] Is SQL/NoSQL injection prevented?
- [ ] Are passwords hashed (if applicable)?
- [ ] Is sensitive data protected?

**Consistency:**
- [ ] Does it match existing code style?
- [ ] Are naming conventions followed?
- [ ] Is it in the right file/location?
- [ ] Does it fit the architecture?

---

## 🔒 Security Considerations

### Input Validation

Always validate and sanitize user input:

```javascript
// ✅ GOOD - Use express-validator
const { body, validationResult } = require('express-validator');

router.post('/simulate', [
  body('purchasePrice').isFloat({ min: 1 }).toFloat(),
  body('email').isEmail().normalizeEmail()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});

// ❌ BAD - No validation
router.post('/simulate', (req, res) => {
  const price = req.body.purchasePrice; // Could be anything!
  // Process request
});
```

### Authentication

The back office uses simple password authentication. For production:

```javascript
// Current (simple):
if (password === process.env.ADMIN_PASSWORD) { }

// Better (for production):
// 1. Use session-based authentication
// 2. Hash passwords with bcrypt
// 3. Implement rate limiting
// 4. Add CSRF protection
// 5. Use JWT tokens
```

### Database Security

```javascript
// ✅ GOOD - Use parameterized queries (Mongoose does this)
const sim = await Simulation.findOne({ email: userEmail });

// ❌ BAD - Never construct queries from strings
const query = `db.simulations.find({email: '${userEmail}'})`; // Injection risk!
```

---

## 📚 Resources for AI Assistants

### Quick Reference

**Calculate net income for one year:**
```javascript
const annualRent = monthlyRent * 12;
const commission = annualRent * commissionRate;
const netIncome = annualRent - commission - annualFee;
const yield = (netIncome / purchasePrice) * 100;
```

**Query all simulations:**
```javascript
const simulations = await Simulation.find()
  .sort({ createdAt: -1 })
  .limit(20)
  .lean();
```

**Render an EJS view:**
```javascript
res.render('viewName', {
  title: 'Page Title',
  data: dataObject,
  user: req.user
});
```

**Handle errors:**
```javascript
try {
  // Code that might throw
} catch (error) {
  console.error('Context:', error);
  res.status(500).render('error', {
    title: 'Error',
    error: process.env.NODE_ENV === 'development' ? error : {}
  });
}
```

### External Documentation

- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Mongoose Docs](https://mongoosejs.com/docs/guide.html)
- [EJS Syntax](https://ejs.co/#docs)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [express-validator](https://express-validator.github.io/docs/)

---

## 🎯 AI Task Templates

### Task: "Add a new field to simulations"

1. **Update model** (`models/Simulation.js`):
```javascript
const simulationSchema = new mongoose.Schema({
  // ... existing fields ...
  newField: {
    type: String,
    required: false
  }
});
```

2. **Update form** (`views/index.ejs`):
```html
<div class="mb-4">
  <label for="newField" class="form-label">New Field</label>
  <input type="text" class="form-control" id="newField" name="newField">
</div>
```

3. **Update route** (`routes/simulator.js`):
```javascript
body('newField').optional().trim().escape()
```

4. **Update results** (`views/results.ejs`):
```html
<p><strong>New Field:</strong> <%= formData.newField %></p>
```

### Task: "Add new validation rule"

1. **Update route validation** (`routes/simulator.js`):
```javascript
body('purchasePrice')
  .isFloat({ min: 10000, max: 10000000 })
  .withMessage('Purchase price must be between €10,000 and €10,000,000')
```

2. **Update frontend validation** (`public/js/main.js`):
```javascript
document.getElementById('purchasePrice').addEventListener('input', function() {
  const value = parseFloat(this.value);
  if (value < 10000 || value > 10000000) {
    this.classList.add('is-invalid');
  } else {
    this.classList.remove('is-invalid');
  }
});
```

### Task: "Add new chart/visualization"

1. **Add canvas** (`views/results.ejs`):
```html
<canvas id="newChart"></canvas>
```

2. **Add Chart.js config**:
```javascript
const ctx = document.getElementById('newChart').getContext('2d');
new Chart(ctx, {
  type: 'bar', // or 'line', 'pie', etc.
  data: {
    labels: ['Label 1', 'Label 2'],
    datasets: [{
      label: 'Dataset',
      data: [value1, value2],
      backgroundColor: 'rgba(16, 185, 129, 0.8)'
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true
  }
});
```

---

## 💬 Communication Guidelines

### For AI Assistants

When making changes:

1. **Explain what you're doing**: "I'm adding a validation check for..."
2. **Highlight important changes**: "Note: This changes the database schema"
3. **Mention trade-offs**: "This approach is simpler but less flexible"
4. **Suggest alternatives**: "Alternatively, we could..."
5. **Flag potential issues**: "This might cause problems if..."

### For Human Reviewers

When providing feedback to AI:

1. **Be specific**: "Change the color to #10b981" not "Make it greener"
2. **Provide context**: "This is for mobile screens under 768px"
3. **Reference existing code**: "Use the same pattern as in simulator.js line 45"
4. **Explain the why**: "We need this because customers reported..."

---

## 🚀 Deployment Notes

Before deploying:

1. **Environment variables**: Set production values in `.env`
2. **Security**: Change `ADMIN_PASSWORD` and `SESSION_SECRET`
3. **Database**: Ensure MongoDB is properly configured and backed up
4. **Testing**: Run through manual test checklist
5. **Monitoring**: Set up logging and error tracking
6. **Performance**: Test with realistic data volumes
7. **Backup**: Ensure database backups are configured

---

## 📞 Getting Help

If you're an AI assistant and encounter something unclear:

1. **Check this document first**
2. **Look at existing similar code in the project**
3. **Reference the external documentation links**
4. **Ask the human for clarification**

If you're a human developer:

1. **Check README.md for basic setup**
2. **Check this document for development guidelines**
3. **Look at code comments**
4. **Contact the project maintainers**

---

**Thank you for contributing to Emerald Stay! 🏠💚**

