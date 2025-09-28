/**
 * Main Application Entry Point
 * Handles app initialization and state management
 */

class TelemedApp {
    constructor() {
        this.currentScreen = 'home';
        this.currentTab = 'symptoms';
        this.language = 'en';
        this.isLoading = false;
        
        this.init();
    }

    init() {
        this.render();
        this.setupEventListeners();
        this.loadTranslations();
    }

    render() {
        const app = document.getElementById('app');
        if (!app) return;

        switch (this.currentScreen) {
            case 'home':
                app.innerHTML = this.renderHomePage();
                break;
            case 'menu':
                app.innerHTML = this.renderMenuPage();
                break;
            case 'app':
                app.innerHTML = this.renderAppPage();
                break;
            case 'consultations':
                app.innerHTML = this.renderConsultationsPage();
                break;
            case 'maternal':
                app.innerHTML = this.renderMaternalPage();
                break;
            case 'menstrual':
                app.innerHTML = this.renderMenstrualPage();
                break;
            default:
                app.innerHTML = this.renderHomePage();
        }
    }

    renderHomePage() {
        return `
            <div class="home-page">
                <div class="home-corner-container">
                    <button class="home-corner-btn" onclick="app.handleTranslatePress()">
                        Translate
                    </button>
                    <button class="home-corner-btn home-emergency-btn" onclick="app.handleEmergencyPress()">
                        Emergency
                    </button>
                </div>
                
                <div class="home-center-content">
                    <div class="home-logo-wrapper">
                        <img src="assets/logo.svg" alt="Telemedicine Logo" class="home-logo">
                    </div>
                    <h1 class="home-title">Telemedicine</h1>
                    <button class="home-get-started-btn" onclick="app.handleGetStarted()">
                        Get Started
                    </button>
                </div>
            </div>
        `;
    }

    renderMenuPage() {
        return `
            <div class="menu-page">
                <div class="menu-header">
                    <div class="menu-header-content">
                        <div>
                            <h1 class="menu-app-name">स्वास्थSetu</h1>
                            <p class="menu-tagline">आपका स्वास्थ्य, हमारी प्राथमिकता</p>
                        </div>
                        <div class="header-actions">
                            <button class="emergency-btn" onclick="app.handleEmergencyPress()">
                                SOS
                            </button>
                            <button class="profile-btn" onclick="app.handleSettings()">
                                ☰
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="menu-body">
                    <div class="menu-grid">
                        <div class="menu-card" onclick="app.handleMenuSelect('consultations')">
                            <i class="fas fa-user-md menu-card-icon"></i>
                            <h3 class="menu-card-title">Doctor Consultations</h3>
                        </div>
                        <div class="menu-card" onclick="app.handleMenuSelect('records')">
                            <i class="fas fa-file-medical menu-card-icon"></i>
                            <h3 class="menu-card-title">Records</h3>
                        </div>
                        <div class="menu-card" onclick="app.handleMenuSelect('pharmacy')">
                            <i class="fas fa-pills menu-card-icon"></i>
                            <h3 class="menu-card-title">Nearest Pharmacy</h3>
                        </div>
                        <div class="menu-card" onclick="app.handleMenuSelect('symptoms')">
                            <i class="fas fa-brain menu-card-icon"></i>
                            <h3 class="menu-card-title">AI Symptom Checker</h3>
                        </div>
                        <div class="menu-card" onclick="app.handleMenuSelect('maternal')">
                            <i class="fas fa-baby menu-card-icon"></i>
                            <h3 class="menu-card-title">Maternal & Child Care</h3>
                        </div>
                        <div class="menu-card" onclick="app.handleMenuSelect('menstrual')">
                            <i class="fas fa-tint menu-card-icon"></i>
                            <h3 class="menu-card-title">Menstrual Hygiene</h3>
                        </div>
                    </div>
                </div>
                
                <div class="footer">
                    <div class="footer-content">
                        <div class="footer-item" onclick="app.handleMenuSelect('home')">
                            <i class="fas fa-home footer-icon"></i>
                            <span class="footer-text">Home</span>
                        </div>
                        <div class="footer-item" onclick="app.handleMenuSelect('symptoms')">
                            <i class="fas fa-brain footer-icon"></i>
                            <span class="footer-text">AI</span>
                        </div>
                        <div class="footer-item" onclick="app.handleMenuSelect('pharmacy')">
                            <i class="fas fa-pills footer-icon"></i>
                            <span class="footer-text">Pharmacy</span>
                        </div>
                        <div class="footer-item" onclick="app.handleSettings()">
                            <i class="fas fa-user footer-icon"></i>
                            <span class="footer-text">Profile</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderAppPage() {
        return `
            <div class="container">
                ${this.currentTab !== 'symptoms' ? `
                    <div class="back-btn" onclick="app.handleBackToMenu()">
                        <span class="back-btn-text">←</span>
                    </div>
                ` : ''}
                
                ${this.currentTab !== 'symptoms' ? `
                    <div class="tab-bar">
                        <button class="tab-btn ${this.currentTab === 'symptoms' ? 'active' : ''}" onclick="app.setTab('symptoms')">
                            Symptoms
                        </button>
                        <button class="tab-btn ${this.currentTab === 'records' ? 'active' : ''}" onclick="app.setTab('records')">
                            Records
                        </button>
                        <button class="tab-btn ${this.currentTab === 'medicines' ? 'active' : ''}" onclick="app.setTab('medicines')">
                            Medicines
                        </button>
                    </div>
                ` : ''}
                
                <div class="flex-1">
                    ${this.renderCurrentTab()}
                </div>
            </div>
        `;
    }

    renderCurrentTab() {
        switch (this.currentTab) {
            case 'symptoms':
                return this.renderSymptomsPage();
            case 'records':
                return this.renderRecordsPage();
            case 'medicines':
                return this.renderMedicinesPage();
            default:
                return this.renderSymptomsPage();
        }
    }

    renderSymptomsPage() {
        return `
            <div class="symptoms-page">
                <div class="symptoms-header">
                    <button class="back-btn" onclick="app.handleBackToMenu()">
                        <span class="back-btn-text">←</span>
                    </button>
                    <h1 class="symptoms-header-title">AI Symptom Checker</h1>
                    <div style="width: 32px;"></div>
                </div>
                
                <div class="symptoms-body">
                    <h2 class="symptoms-hindi-heading">आपके लक्षण बताएं</h2>
                    
                    <div class="symptoms-input-card">
                        <textarea 
                            id="symptomsInput" 
                            class="symptoms-input" 
                            placeholder="Enter your symptoms (e.g., fever, cough, headache)"
                            rows="4"
                        ></textarea>
                        
                        <button class="symptoms-check-btn" onclick="app.handleSymptomCheck()">
                            Check Symptoms
                        </button>
                    </div>
                    
                    <div id="symptomsLoading" class="symptoms-loading-container" style="display: none;">
                        <div class="spinner"></div>
                        <p class="symptoms-loading-text">Please wait...</p>
                    </div>
                    
                    <div id="symptomsResult" class="symptoms-result-card" style="display: none;">
                        <h3 class="symptoms-result-title">Result</h3>
                        <div id="symptomsResultContent"></div>
                    </div>
                </div>
            </div>
        `;
    }

    renderRecordsPage() {
        return `
            <div class="records-page">
                <div class="records-header">
                    <h1 class="records-header-title">🩺 Nabha Telemedicine</h1>
                    <p class="records-header-subtitle">Patient Records</p>
                </div>
                
                <div class="records-content">
                    <h2 class="records-title">Patient Records</h2>
                    <p class="records-subtitle">View your medical history and treatment records</p>
                    
                    <div id="recordsList">
                        <div class="record-card">
                            <h3 class="record-patient-name">Aman Singh</h3>
                            <p class="record-detail">
                                <span class="record-label">Symptoms:</span> Fever, Cough
                            </p>
                            <p class="record-detail">
                                <span class="record-label">Diagnosis:</span> Common Cold
                            </p>
                            <p class="record-detail">
                                <span class="record-label">Medicines:</span> Paracetamol 500mg, Cough Syrup
                            </p>
                            <p class="record-detail">
                                <span class="record-label">Next Visit:</span> 2025-09-20
                            </p>
                        </div>
                        
                        <div class="record-card">
                            <h3 class="record-patient-name">Neha Sharma</h3>
                            <p class="record-detail">
                                <span class="record-label">Symptoms:</span> Headache
                            </p>
                            <p class="record-detail">
                                <span class="record-label">Diagnosis:</span> Migraine
                            </p>
                            <p class="record-detail">
                                <span class="record-label">Medicines:</span> Paracetamol 500mg
                            </p>
                            <p class="record-detail">
                                <span class="record-label">Next Visit:</span> 2025-09-15
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderMedicinesPage() {
        return `
            <div class="medicine-page">
                <div class="medicine-header">
                    <h1 class="medicine-header-title">💊 Nabha Telemedicine</h1>
                    <p class="medicine-header-subtitle">Medicines</p>
                </div>
                
                <div class="medicine-content">
                    <h2 class="medicine-title">Suggested Medicines</h2>
                    <p class="medicine-subtitle">View your prescribed medications and dosage information</p>
                    
                    <div id="medicinesList">
                        <div class="medicine-card">
                            <h3 class="medicine-name">Paracetamol 500mg</h3>
                            <p class="medicine-detail">
                                <span class="record-label">Dose:</span> Twice a day
                            </p>
                            <p class="medicine-detail">
                                <span class="record-label">Availability:</span> 10
                            </p>
                            <p class="medicine-detail">
                                <span class="record-label">Expiry Date:</span> 2025-12-31
                            </p>
                            <button class="medicine-button" onclick="app.handleTakeMedicine('Paracetamol 500mg')">
                                Take
                            </button>
                        </div>
                        
                        <div class="medicine-card">
                            <h3 class="medicine-name">Cough Syrup</h3>
                            <p class="medicine-detail">
                                <span class="record-label">Dose:</span> 10ml thrice a day
                            </p>
                            <p class="medicine-detail">
                                <span class="record-label">Availability:</span> 0
                            </p>
                            <p class="medicine-detail">
                                <span class="record-label">Expiry Date:</span> 2024-06-30
                            </p>
                            <button class="medicine-button" disabled>
                                Take
                            </button>
                        </div>
                        
                        <div class="medicine-card">
                            <h3 class="medicine-name">ORS</h3>
                            <p class="medicine-detail">
                                <span class="record-label">Dose:</span> 1 sachet per day
                            </p>
                            <p class="medicine-detail">
                                <span class="record-label">Availability:</span> 5
                            </p>
                            <p class="medicine-detail">
                                <span class="record-label">Expiry Date:</span> 2026-03-15
                            </p>
                            <button class="medicine-button" onclick="app.handleTakeMedicine('ORS')">
                                Take
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderConsultationsPage() {
        return `
            <div class="consultations-page">
                <div class="consultations-header">
                    <button class="back-btn" onclick="app.handleBackToMenu()">
                        <span class="back-btn-text">←</span>
                    </button>
                    <h1 class="consultations-header-title">Doctor Consultations</h1>
                    <div style="width: 32px;"></div>
                </div>
                
                <div class="consultations-body">
                    <h2 class="consultations-title">Doctor Consultations</h2>
                    <p class="consultations-subtitle">
                        Connect with qualified healthcare professionals for remote consultations and medical advice.
                    </p>
                    
                    <div class="consultations-features">
                        <div class="consultations-feature">
                            <i class="fas fa-video consultations-feature-icon"></i>
                            <h3 class="consultations-feature-title">Video Consultations</h3>
                            <p class="consultations-feature-description">
                                Schedule face-to-face video calls with doctors for comprehensive medical consultations.
                            </p>
                        </div>
                        
                        <div class="consultations-feature">
                            <i class="fas fa-comments consultations-feature-icon"></i>
                            <h3 class="consultations-feature-title">Chat Support</h3>
                            <p class="consultations-feature-description">
                                Get instant medical advice through secure chat with healthcare professionals.
                            </p>
                        </div>
                        
                        <div class="consultations-feature">
                            <i class="fas fa-calendar consultations-feature-icon"></i>
                            <h3 class="consultations-feature-title">Appointment Booking</h3>
                            <p class="consultations-feature-description">
                                Easily book appointments with specialists based on your medical needs.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderMaternalPage() {
        return `
            <div class="maternal-page">
                <div class="maternal-header">
                    <button class="back-btn" onclick="app.handleBackToMenu()">
                        <span class="back-btn-text">←</span>
                    </button>
                    <h1 class="maternal-header-title">Maternal & Child Care</h1>
                    <div style="width: 32px;"></div>
                </div>
                
                <div class="maternal-body">
                    <h2 class="maternal-title">Maternal & Child Care</h2>
                    <p class="maternal-subtitle">
                        Comprehensive healthcare support for expecting mothers and children with specialized care programs.
                    </p>
                    
                    <div class="maternal-features">
                        <div class="maternal-feature">
                            <i class="fas fa-baby maternal-feature-icon"></i>
                            <h3 class="maternal-feature-title">Prenatal Care</h3>
                            <p class="maternal-feature-description">
                                Regular check-ups and monitoring for expecting mothers throughout pregnancy.
                            </p>
                        </div>
                        
                        <div class="maternal-feature">
                            <i class="fas fa-heart maternal-feature-icon"></i>
                            <h3 class="maternal-feature-title">Postnatal Support</h3>
                            <p class="maternal-feature-description">
                                Comprehensive care and guidance for new mothers and their newborns.
                            </p>
                        </div>
                        
                        <div class="maternal-feature">
                            <i class="fas fa-child maternal-feature-icon"></i>
                            <h3 class="maternal-feature-title">Child Development</h3>
                            <p class="maternal-feature-description">
                                Track and support your child's growth and development milestones.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderMenstrualPage() {
        return `
            <div class="menstrual-page">
                <div class="menstrual-header">
                    <button class="back-btn" onclick="app.handleBackToMenu()">
                        <span class="back-btn-text">←</span>
                    </button>
                    <h1 class="menstrual-header-title">Menstrual Hygiene</h1>
                    <div style="width: 32px;"></div>
                </div>
                
                <div class="menstrual-body">
                    <h2 class="menstrual-title">Menstrual Hygiene</h2>
                    <p class="menstrual-subtitle">
                        Educational resources and support for menstrual health and hygiene management.
                    </p>
                    
                    <div class="menstrual-features">
                        <div class="menstrual-feature">
                            <i class="fas fa-tint menstrual-feature-icon"></i>
                            <h3 class="menstrual-feature-title">Hygiene Education</h3>
                            <p class="menstrual-feature-description">
                                Learn about proper menstrual hygiene practices and health management.
                            </p>
                        </div>
                        
                        <div class="menstrual-feature">
                            <i class="fas fa-calendar-alt menstrual-feature-icon"></i>
                            <h3 class="menstrual-feature-title">Cycle Tracking</h3>
                            <p class="menstrual-feature-description">
                                Track your menstrual cycle and get personalized health insights.
                            </p>
                        </div>
                        
                        <div class="menstrual-feature">
                            <i class="fas fa-user-md menstrual-feature-icon"></i>
                            <h3 class="menstrual-feature-title">Expert Consultation</h3>
                            <p class="menstrual-feature-description">
                                Connect with gynecologists for specialized menstrual health advice.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Event Handlers
    handleGetStarted() {
        this.currentScreen = 'menu';
        this.render();
    }

    handleMenuSelect(key) {
        if (key === 'records') {
            this.currentScreen = 'app';
            this.currentTab = 'records';
        } else if (key === 'symptoms') {
            this.currentScreen = 'app';
            this.currentTab = 'symptoms';
        } else if (key === 'pharmacy') {
            this.currentScreen = 'app';
            this.currentTab = 'medicines';
        } else if (key === 'consultations') {
            this.currentScreen = 'consultations';
        } else if (key === 'maternal') {
            this.currentScreen = 'maternal';
        } else if (key === 'menstrual') {
            this.currentScreen = 'menstrual';
        } else if (key === 'home') {
            this.currentScreen = 'home';
        }
        this.render();
    }

    setTab(tab) {
        this.currentTab = tab;
        this.render();
    }

    handleBackToMenu() {
        this.currentScreen = 'menu';
        this.render();
    }

    handleTranslatePress() {
        const languages = [
            { name: 'English', code: 'en' },
            { name: 'हिन्दी', code: 'hi' },
            { name: 'ਪੰਜਾਬੀ', code: 'pa' }
        ];

        const languageList = languages.map(lang => 
            `<button class="btn btn-outline" onclick="app.setLanguage('${lang.code}')">${lang.name}</button>`
        ).join('');

        this.showModal('Select Language', `
            <div style="text-align: center;">
                <p style="margin-bottom: 20px;">Choose your preferred language</p>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                    ${languageList}
                </div>
            </div>
        `);
    }

    setLanguage(langCode) {
        this.language = langCode;
        this.hideModal();
        this.showAlert(`Language set to ${langCode === 'en' ? 'English' : langCode === 'hi' ? 'हिन्दी' : 'ਪੰਜਾਬੀ'}`, 'success');
    }

    handleEmergencyPress() {
        this.showModal('Emergency Contact', `
            <div style="text-align: center;">
                <p style="margin-bottom: 20px; color: #ef4444; font-weight: bold;">Emergency Services</p>
                <p style="margin-bottom: 16px;">Call emergency services immediately:</p>
                <a href="tel:112" class="btn btn-danger" style="margin-bottom: 16px;">
                    <i class="fas fa-phone"></i> Call 112
                </a>
                <p style="font-size: 14px; color: #6b7280;">
                    For medical emergencies, contact your local emergency services or nearest hospital.
                </p>
            </div>
        `);
    }

    handleSettings() {
        this.showModal('Settings', `
            <div style="text-align: center;">
                <p style="margin-bottom: 20px;">Settings and Profile</p>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                    <button class="btn btn-outline" onclick="app.handleTranslatePress()">
                        <i class="fas fa-language"></i> Change Language
                    </button>
                    <button class="btn btn-outline" onclick="app.showAlert('Profile settings coming soon!', 'info')">
                        <i class="fas fa-user"></i> Profile Settings
                    </button>
                    <button class="btn btn-outline" onclick="app.showAlert('Notifications settings coming soon!', 'info')">
                        <i class="fas fa-bell"></i> Notifications
                    </button>
                </div>
            </div>
        `);
    }

    handleSymptomCheck() {
        const input = document.getElementById('symptomsInput');
        if (!input || !input.value.trim()) {
            this.showAlert('Please enter at least one symptom to check.', 'warning');
            return;
        }

        const loadingDiv = document.getElementById('symptomsLoading');
        const resultDiv = document.getElementById('symptomsResult');
        const resultContent = document.getElementById('symptomsResultContent');

        if (loadingDiv) loadingDiv.style.display = 'flex';
        if (resultDiv) resultDiv.style.display = 'none';

        // Simulate AI processing
        setTimeout(() => {
            const symptoms = input.value.toLowerCase();
            let result = {
                probableCondition: 'General Fatigue / सामान्य थकान',
                advice: 'Rest, hydrate well, and monitor symptoms. Visit a doctor if symptoms persist.',
                suggestedMedicines: ['ORS', 'Paracetamol 500mg']
            };

            if (symptoms.includes('cough') || symptoms.includes('खांसी')) {
                result = {
                    probableCondition: 'Common Cold / सामान्य सर्दी',
                    advice: 'Rest, hydrate well, and monitor symptoms. Visit a doctor if symptoms persist.',
                    suggestedMedicines: ['Paracetamol 500mg', 'Cough Syrup']
                };
            }

            if (resultContent) {
                resultContent.innerHTML = `
                    <p class="symptoms-result-line">
                        <span class="symptoms-result-label">Condition:</span> ${result.probableCondition}
                    </p>
                    <p class="symptoms-result-line">
                        <span class="symptoms-result-label">Advice:</span> ${result.advice}
                    </p>
                    <p class="symptoms-result-line">
                        <span class="symptoms-result-label">Medicines:</span> ${result.suggestedMedicines.join(', ')}
                    </p>
                `;
            }

            if (loadingDiv) loadingDiv.style.display = 'none';
            if (resultDiv) resultDiv.style.display = 'block';
        }, 1500);
    }

    handleTakeMedicine(medicineName) {
        this.showAlert(`Take medicine: ${medicineName}`, 'success');
    }

    // Utility Methods
    showAlert(message, type = 'info') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.textContent = message;
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '20px';
        alertDiv.style.left = '50%';
        alertDiv.style.transform = 'translateX(-50%)';
        alertDiv.style.zIndex = '1000';
        alertDiv.style.maxWidth = '400px';
        alertDiv.style.width = '90%';

        document.body.appendChild(alertDiv);

        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 3000);
    }

    showModal(title, content) {
        const modalDiv = document.createElement('div');
        modalDiv.className = 'modal-overlay';
        modalDiv.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close" onclick="app.hideModal()">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;

        modalDiv.onclick = (e) => {
            if (e.target === modalDiv) {
                this.hideModal();
            }
        };

        document.body.appendChild(modalDiv);
    }

    hideModal() {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.remove();
        }
    }

    setupEventListeners() {
        // Add any global event listeners here
    }

    loadTranslations() {
        // Load translation data if needed
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TelemedApp();
});
