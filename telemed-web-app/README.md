# Telemedicine Web Application

A comprehensive telemedicine web application converted from a React Native mobile app. This web app provides healthcare services including AI-powered symptom checking, patient records management, medicine tracking, and specialized care modules.

## Features

### 🏠 Home Page
- Welcome screen with app branding
- Quick access to emergency services
- Multi-language support (English, Hindi, Punjabi)
- Get Started button to access main features

### 🏥 Main Menu
- **Doctor Consultations**: Video calls and chat with healthcare professionals
- **Patient Records**: View medical history and treatment records
- **Nearest Pharmacy**: Find nearby pharmacies and medicine availability
- **AI Symptom Checker**: Intelligent symptom analysis and disease prediction
- **Maternal & Child Care**: Specialized care for expecting mothers and children
- **Menstrual Hygiene**: Educational resources and cycle tracking

### 🤖 AI Symptom Checker
- Natural language symptom input
- AI-powered disease prediction
- Treatment recommendations
- Medicine suggestions
- Confidence scoring

### 📋 Patient Records
- Medical history tracking
- Diagnosis and treatment records
- Medicine prescriptions
- Next visit scheduling

### 💊 Medicine Management
- Prescribed medicine tracking
- Dosage information
- Availability status
- Expiry date monitoring

### 👩‍⚕️ Specialized Care
- **Maternal Care**: Prenatal and postnatal support
- **Menstrual Health**: Cycle tracking and hygiene education
- **Consultations**: Video and chat consultations

## Technology Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Vanilla JS with modern features
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Typography (Inter font family)

### Backend
- **Node.js**: Server runtime
- **Express.js**: Web framework
- **RESTful API**: Clean API design
- **CORS**: Cross-origin resource sharing

### AI Integration
- **Python Flask**: AI model API server
- **Scikit-learn**: Machine learning model
- **Pandas**: Data processing
- **Pickle**: Model serialization

### Data Storage
- **Mock Firebase**: Simulated cloud database
- **Local Storage**: Client-side data persistence
- **JSON**: Data exchange format

## Project Structure

```
telemed-web-app/
├── index.html              # Main HTML file
├── css/                    # Stylesheets
│   ├── styles.css         # Base styles and utilities
│   ├── components.css     # Component-specific styles
│   └── pages.css          # Page-specific styles
├── js/                     # JavaScript files
│   ├── app.js             # Main application logic
│   ├── router.js          # Client-side routing
│   ├── components.js      # Reusable components
│   ├── pages/             # Page-specific scripts
│   ├── utils/             # Utility functions
│   │   ├── translations.js # Multi-language support
│   │   ├── firebase.js    # Database utilities
│   │   └── api.js         # API communication
│   └── data/              # Data files
│       ├── symptoms.js    # Symptom database
│       └── conditions.js  # Medical conditions database
├── backend/                # Node.js backend
│   ├── server.js          # Express server
│   ├── routes/            # API routes
│   ├── controllers/       # Business logic
│   └── model/             # Data models
├── ai-model/              # Python AI service
│   ├── app.py             # Flask API server
│   ├── predict.py         # Prediction logic
│   ├── train_model.py     # Model training
│   ├── models/            # Trained models
│   └── requirements.txt   # Python dependencies
├── assets/                # Static assets
│   └── logo.svg          # App logo
└── package.json           # Project configuration
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.8 or higher)
- Modern web browser

### 1. Clone/Download the Project
```bash
# If using git
git clone <repository-url>
cd telemed-web-app

# Or download and extract the ZIP file
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

### 3. Install AI Model Dependencies
```bash
cd ai-model
pip install -r requirements.txt
cd ..
```

### 4. Start the Services

#### Option A: Start All Services (Recommended)
```bash
# Terminal 1: Start the web server
npm start

# Terminal 2: Start the backend API
npm run backend

# Terminal 3: Start the AI service
npm run ai
```

#### Option B: Manual Start
```bash
# Start web server (serves on http://localhost:8000)
python -m http.server 8000

# Start backend API (serves on http://localhost:3000)
cd backend && npm start

# Start AI service (serves on http://localhost:5000)
cd ai-model && python app.py
```

#### Option C: Quick Start Scripts
```bash
# Windows
start.bat

# Linux/Mac
chmod +x start.sh
./start.sh
```

### 5. Access the Application
Open your web browser and navigate to:
- **Main App**: http://localhost:8000
- **Backend API**: http://localhost:3000
- **AI Service**: http://localhost:5000

## Usage

### Getting Started
1. Open the web application in your browser
2. Click "Get Started" on the home page
3. Navigate through the main menu to access different features
4. Use the AI Symptom Checker to get health insights
5. View and manage your medical records
6. Track your prescribed medicines

### AI Symptom Checker
1. Navigate to "AI Symptom Checker" from the main menu
2. Describe your symptoms in natural language
3. Click "Check Symptoms" to get AI analysis
4. Review the predicted condition, advice, and suggested medicines

### Multi-language Support
1. Click the "Translate" button on the home page
2. Select your preferred language (English, Hindi, Punjabi)
3. The interface will update to your selected language

## API Endpoints

### Backend API (Port 3000)
- `GET /api/records` - Get patient records
- `POST /api/records` - Create new record
- `GET /api/medicines` - Get medicines
- `POST /api/medicines` - Add medicine
- `POST /api/symptoms/check` - Check symptoms

### AI Service API (Port 5000)
- `GET /health` - Health check
- `POST /predict` - Predict disease from symptoms
- `GET /symptoms` - Get supported symptoms
- `GET /model-info` - Get model information

## Customization

### Adding New Languages
1. Edit `js/utils/translations.js`
2. Add new language object with translations
3. Update language selection in the app

### Styling Customization
1. Modify CSS files in the `css/` directory
2. Update color schemes, fonts, and layouts
3. Ensure responsive design for mobile devices

### Adding New Features
1. Create new page components in `js/pages/`
2. Add corresponding CSS in `css/pages.css`
3. Update routing in `js/app.js`
4. Add API endpoints in the backend if needed

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Mobile Responsiveness

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes

## Security Considerations

- Input validation on all forms
- CORS enabled for API access
- No sensitive data stored in localStorage
- Mock authentication system (replace with real auth in production)

## Performance Optimization

- Minified CSS and JavaScript (for production)
- Optimized images and assets
- Lazy loading for large datasets
- Efficient DOM manipulation

## Troubleshooting

### Common Issues

1. **AI Service Not Working**
   - Ensure Python dependencies are installed
   - Check if the model file exists in `ai-model/models/`
   - Verify the AI service is running on port 5000

2. **Backend API Errors**
   - Check if Node.js dependencies are installed
   - Ensure the backend is running on port 3000
   - Check browser console for CORS errors

3. **Styling Issues**
   - Clear browser cache
   - Check if all CSS files are loaded
   - Verify file paths are correct

4. **Translation Not Working**
   - Check if `translations.js` is loaded
   - Verify language codes are correct
   - Check browser console for JavaScript errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Check the troubleshooting section
- Review the code comments
- Create an issue in the repository

## Future Enhancements

- Real Firebase integration
- User authentication system
- Payment integration
- Video calling functionality
- Push notifications
- Offline support
- Progressive Web App (PWA) features
- Advanced AI models
- Integration with wearable devices
- Telemedicine platform integration
