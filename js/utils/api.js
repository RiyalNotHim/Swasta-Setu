/**
 * API utility functions for communicating with the backend
 */

const API_BASE_URL = 'http://localhost:3000/api';

class ApiService {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    /**
     * Make a generic API request
     * @param {string} endpoint - API endpoint
     * @param {object} options - Fetch options
     * @returns {Promise} API response
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const config = { ...defaultOptions, ...options };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    /**
     * GET request
     * @param {string} endpoint - API endpoint
     * @returns {Promise} API response
     */
    async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    /**
     * POST request
     * @param {string} endpoint - API endpoint
     * @param {object} data - Request body data
     * @returns {Promise} API response
     */
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    /**
     * PUT request
     * @param {string} endpoint - API endpoint
     * @param {object} data - Request body data
     * @returns {Promise} API response
     */
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    /**
     * DELETE request
     * @param {string} endpoint - API endpoint
     * @returns {Promise} API response
     */
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    // Records API
    async getRecords() {
        return this.get('/records');
    }

    async getRecord(id) {
        return this.get(`/records/${id}`);
    }

    async createRecord(recordData) {
        return this.post('/records', recordData);
    }

    async updateRecord(id, recordData) {
        return this.put(`/records/${id}`, recordData);
    }

    async deleteRecord(id) {
        return this.delete(`/records/${id}`);
    }

    // Medicines API
    async getMedicines() {
        return this.get('/medicines');
    }

    async getMedicine(id) {
        return this.get(`/medicines/${id}`);
    }

    async createMedicine(medicineData) {
        return this.post('/medicines', medicineData);
    }

    async updateMedicine(id, medicineData) {
        return this.put(`/medicines/${id}`, medicineData);
    }

    async deleteMedicine(id) {
        return this.delete(`/medicines/${id}`);
    }

    // Symptoms API
    async checkSymptoms(symptoms) {
        return this.post('/symptoms/check', { symptoms });
    }

    async getSymptomHistory() {
        return this.get('/symptoms/history');
    }

    async saveSymptomCheck(symptomData) {
        return this.post('/symptoms', symptomData);
    }

    // AI Model API (if backend supports it)
    async predictDisease(symptoms) {
        try {
            return this.post('/ai/predict', { symptoms });
        } catch (error) {
            console.warn('AI prediction not available, using fallback');
            return this.fallbackPrediction(symptoms);
        }
    }

    // Fallback prediction when AI service is not available
    fallbackPrediction(symptoms) {
        const symptomsText = symptoms.toLowerCase();
        
        if (symptomsText.includes('fever') || symptomsText.includes('temperature')) {
            return {
                probableCondition: 'Fever / बुखार',
                advice: 'Rest, stay hydrated, and monitor temperature. Consult a doctor if fever persists for more than 3 days.',
                suggestedMedicines: ['Paracetamol 500mg', 'ORS'],
                confidence: 0.7
            };
        }
        
        if (symptomsText.includes('cough') || symptomsText.includes('खांसी')) {
            return {
                probableCondition: 'Common Cold / सामान्य सर्दी',
                advice: 'Rest, stay hydrated, and avoid cold foods. Consult a doctor if cough persists for more than a week.',
                suggestedMedicines: ['Paracetamol 500mg', 'Cough Syrup'],
                confidence: 0.8
            };
        }
        
        if (symptomsText.includes('headache') || symptomsText.includes('सिरदर्द')) {
            return {
                probableCondition: 'Headache / सिरदर्द',
                advice: 'Rest in a quiet, dark room. Apply cold compress. Consult a doctor if headache is severe or persistent.',
                suggestedMedicines: ['Paracetamol 500mg'],
                confidence: 0.6
            };
        }
        
        if (symptomsText.includes('stomach') || symptomsText.includes('पेट')) {
            return {
                probableCondition: 'Stomach Ache / पेट दर्द',
                advice: 'Avoid spicy foods, eat light meals. Consult a doctor if pain is severe or persistent.',
                suggestedMedicines: ['ORS', 'Antacid'],
                confidence: 0.5
            };
        }
        
        // Default response
        return {
            probableCondition: 'General Fatigue / सामान्य थकान',
            advice: 'Rest, stay hydrated, and monitor symptoms. Consult a doctor if symptoms persist or worsen.',
            suggestedMedicines: ['ORS', 'Paracetamol 500mg'],
            confidence: 0.3
        };
    }

    // Emergency API
    async sendEmergencyAlert(emergencyData) {
        return this.post('/emergency/alert', emergencyData);
    }

    async getEmergencyContacts() {
        return this.get('/emergency/contacts');
    }

    // User API
    async getUserProfile() {
        return this.get('/user/profile');
    }

    async updateUserProfile(profileData) {
        return this.put('/user/profile', profileData);
    }

    async updateLanguage(language) {
        return this.put('/user/language', { language });
    }

    // Consultation API
    async getConsultations() {
        return this.get('/consultations');
    }

    async bookConsultation(consultationData) {
        return this.post('/consultations', consultationData);
    }

    async getConsultation(id) {
        return this.get(`/consultations/${id}`);
    }

    // Pharmacy API
    async getNearbyPharmacies(location) {
        return this.get(`/pharmacy/nearby?lat=${location.lat}&lng=${location.lng}`);
    }

    async searchMedicines(query) {
        return this.get(`/pharmacy/search?q=${encodeURIComponent(query)}`);
    }

    // Health Records API
    async getHealthRecords() {
        return this.get('/health/records');
    }

    async addHealthRecord(recordData) {
        return this.post('/health/records', recordData);
    }

    async updateHealthRecord(id, recordData) {
        return this.put(`/health/records/${id}`, recordData);
    }

    // Maternal Care API
    async getMaternalRecords() {
        return this.get('/maternal/records');
    }

    async addMaternalRecord(recordData) {
        return this.post('/maternal/records', recordData);
    }

    async getPrenatalSchedule() {
        return this.get('/maternal/prenatal-schedule');
    }

    // Menstrual Health API
    async getMenstrualRecords() {
        return this.get('/menstrual/records');
    }

    async addMenstrualRecord(recordData) {
        return this.post('/menstrual/records', recordData);
    }

    async getCyclePredictions() {
        return this.get('/menstrual/predictions');
    }
}

// Create a singleton instance
const apiService = new ApiService();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApiService;
} else {
    // Make available globally
    window.ApiService = ApiService;
    window.apiService = apiService;
}
