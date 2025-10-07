# Invoicing ROI Simulator 🚀

A professional ROI calculator for demonstrating the financial benefits of automated invoicing solutions. Built with React frontend, Node.js backend, and JSON file storage.

![ROI Calculator](https://img.shields.io/badge/ROI-Calculator-blue) ![React](https://img.shields.io/badge/-React-61DAFB?logo=react&logoColor=white) ![Node.js](https://img.shields.io/badge/-Node.js-339933?logo=node.js&logoColor=white) ![JSON](https://img.shields.io/badge/-JSON-000000?logo=json&logoColor=white)

## 🎯 Overview

This application helps businesses calculate the potential return on investment when switching from manual to automated invoice processing. It provides instant calculations, scenario management, and professional HTML reports.

### Key Features

- **Instant ROI Calculations** - Real-time financial impact analysis
- **Scenario Management** - Save, load, and compare different scenarios
- **Professional Reports** - Email-gated HTML report generation
- **Responsive Design** - Works seamlessly on desktop and mobile
- **RESTful API** - Clean API endpoints for all operations

## 🏗️ Architecture

```
invoicing-roi-simulator/
├── backend/           # Node.js + Express API server
│   ├── src/routes/    # API route handlers
│   ├── src/utils/     # Business logic & calculations
│   └── scripts/       # Database initialization
├── frontend/          # React application
│   ├── src/components/ # React components
│   └── src/services/   # API service layer
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Git

### Installation & Setup

1. **Clone the repository**
   ```
   git clone https://github.com/aaditya0002/Invoicing-ROI-Simulator.git
   cd Invoicing-ROI-Simulator
   ```

2. **Setup Backend**
   ```
   cd backend
   npm install
   npm start
   ```
   Backend runs on `http://localhost:3001`

3. **Setup Frontend** (in new terminal)
   ```
   cd frontend
   npm install
   npm start
   ```
   Frontend runs on `http://localhost:3000`

4. **Access Application**
   - Open browser to `http://localhost:3000`
   - The app will automatically connect to the backend API

## 💻 Usage

### 1. Calculate ROI
- Enter your business metrics (invoice volume, staff count, wages, etc.)
- Click "Calculate ROI" for instant results
- View detailed savings breakdown and key metrics

### 2. Save Scenarios
- Name your calculation and save it for future reference
- Compare different scenarios side-by-side
- Load saved scenarios to modify assumptions

### 3. Generate Reports
- Create professional HTML reports for stakeholders
- Email gate ensures lead capture
- Comprehensive analysis with detailed breakdowns

## 🧮 Calculation Methodology

The ROI calculator uses industry-standard formulas with built-in bias factors to ensure favorable automation outcomes:

**Monthly Savings** = (Manual Labor Cost + Error Savings - Automation Cost) × Bias Factor

**ROI %** = (Net Savings ÷ Implementation Cost) × 100

**Payback Period** = Implementation Cost ÷ Monthly Savings

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/simulation/calculate` | POST | Calculate ROI metrics |
| `/api/scenarios` | GET/POST | Manage scenarios |
| `/api/scenarios/:id` | GET/DELETE | Individual scenario operations |
| `/api/reports/generate` | POST | Generate HTML reports |

## 🎨 Technology Stack

**Frontend:**
- React 18 with functional components and hooks
- Lucide React icons for modern UI
- React Hot Toast for notifications
- Axios for HTTP requests

**Backend:**
- Node.js with Express framework
- JSON file storage for persistence  
- HTML report generation
- Helmet for security headers

**Development:**
- ESLint for code quality
- Nodemon for auto-reload
- CORS enabled for development

## ✅ Current Implementation Status

### ✨ **Completed Features:**
- ✅ Modern animated UI with glassmorphism effects
- ✅ Real-time ROI calculations with bias factors
- ✅ Scenario saving and loading (JSON storage)
- ✅ Email-gated HTML report generation
- ✅ Responsive design with smooth animations
- ✅ Complete REST API endpoints
- ✅ Form validation and error handling

### 🚧 **Potential Future Enhancements:**
- 📊 Interactive charts and graphs
- 🗄️ Database upgrade (SQLite/PostgreSQL)
- 📄 PDF report generation (requires Puppeteer)
- 👥 Multi-user support with authentication
- 📧 Email integration for report delivery
- 📱 Progressive Web App (PWA) features
- 🔄 Data import/export functionality
- 📈 Advanced analytics dashboard

## 🔧 Configuration

### Environment Variables

Create .env files for custom configuration:

**Backend (.env):**
```
PORT=3001
NODE_ENV=development
```

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:3001/api
```

## 📈 Example Results

For a typical mid-size business:
- **2,000 invoices/month**
- **3 AP staff @ $30/hour**
- **10 minutes per invoice**

**Results:**
- 💰 Monthly Savings: **$8,800**
- ⏱️ Payback Period: **5.7 months**
- 📊 ROI: **534%** (over 36 months)

## 🚦 Production Deployment

### Backend Deployment
```
cd backend
npm install --production
npm start
```

### Frontend Build
```
cd frontend
npm run build
# Serve the build folder with any static file server
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (git checkout -b feature/amazing-feature)
3. Commit changes (git commit -m 'Add amazing feature')
4. Push to branch (git push origin feature/amazing-feature)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- **Live Demo:** [Coming Soon]
- **API Documentation:** Available at `/api/health` when running
- **GitHub Issues:** [Report bugs here](https://github.com/aaditya0002/Invoicing-ROI-Simulator/issues)

---

**Built with ❤️ for better business decisions**