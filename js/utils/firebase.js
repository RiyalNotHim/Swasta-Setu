/**
 * Firebase utility functions for web app
 * This is a simplified version for the web app - in production, you'd use the actual Firebase SDK
 */

class FirebaseService {
    constructor() {
        this.isInitialized = false;
        this.currentUser = null;
        this.mockData = {
            records: [
                {
                    id: '1',
                    patientName: 'Aman Singh',
                    symptoms: 'Fever, Cough',
                    diagnosis: 'Common Cold',
                    medicines: ['Paracetamol 500mg', 'Cough Syrup'],
                    nextVisit: '2025-09-20',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    patientName: 'Neha Sharma',
                    symptoms: 'Headache',
                    diagnosis: 'Migraine',
                    medicines: ['Paracetamol 500mg'],
                    nextVisit: '2025-09-15',
                    createdAt: new Date().toISOString()
                }
            ],
            medicines: [
                {
                    id: '1',
                    name: 'Paracetamol 500mg',
                    dose: 'Twice a day',
                    availability: 10,
                    expiry: '2025-12-31',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    name: 'Cough Syrup',
                    dose: '10ml thrice a day',
                    availability: 0,
                    expiry: '2024-06-30',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    name: 'ORS',
                    dose: '1 sachet per day',
                    availability: 5,
                    expiry: '2026-03-15',
                    createdAt: new Date().toISOString()
                }
            ],
            symptoms: [],
            consultations: [],
            maternal: [],
            menstrual: []
        };
    }

    /**
     * Initialize Firebase (mock implementation)
     */
    async initialize() {
        try {
            // In a real app, you would initialize Firebase here
            console.log('🔥 Firebase initialized (mock)');
            this.isInitialized = true;
            this.currentUser = {
                uid: 'mock_user_123',
                email: 'patient@nabha.com',
                displayName: 'Mock Patient'
            };
            return true;
        } catch (error) {
            console.error('Firebase initialization failed:', error);
            return false;
        }
    }

    /**
     * Sign in anonymously (mock implementation)
     */
    async signInAnonymously() {
        try {
            this.currentUser = {
                uid: 'mock_user_123',
                email: 'patient@nabha.com',
                displayName: 'Mock Patient'
            };
            return { user: this.currentUser };
        } catch (error) {
            console.error('Anonymous sign-in failed:', error);
            throw error;
        }
    }

    /**
     * Get current user
     */
    getCurrentUser() {
        return this.currentUser;
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return this.currentUser !== null;
    }

    /**
     * Sign out (mock implementation)
     */
    async signOut() {
        this.currentUser = null;
        return true;
    }

    // Firestore-like methods for data operations

    /**
     * Get collection data
     */
    async getCollection(collectionName) {
        if (!this.isInitialized) {
            await this.initialize();
        }
        
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(this.mockData[collectionName] || []);
            }, 100); // Simulate network delay
        });
    }

    /**
     * Get document by ID
     */
    async getDocument(collectionName, docId) {
        if (!this.isInitialized) {
            await this.initialize();
        }
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const collection = this.mockData[collectionName] || [];
                const doc = collection.find(item => item.id === docId);
                resolve(doc || null);
            }, 100);
        });
    }

    /**
     * Add document to collection
     */
    async addDocument(collectionName, data) {
        if (!this.isInitialized) {
            await this.initialize();
        }
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const doc = {
                    id: Date.now().toString(),
                    ...data,
                    createdAt: new Date().toISOString()
                };
                
                if (!this.mockData[collectionName]) {
                    this.mockData[collectionName] = [];
                }
                
                this.mockData[collectionName].push(doc);
                resolve(doc);
            }, 100);
        });
    }

    /**
     * Update document
     */
    async updateDocument(collectionName, docId, data) {
        if (!this.isInitialized) {
            await this.initialize();
        }
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const collection = this.mockData[collectionName] || [];
                const index = collection.findIndex(item => item.id === docId);
                
                if (index !== -1) {
                    this.mockData[collectionName][index] = {
                        ...this.mockData[collectionName][index],
                        ...data,
                        updatedAt: new Date().toISOString()
                    };
                    resolve(this.mockData[collectionName][index]);
                } else {
                    resolve(null);
                }
            }, 100);
        });
    }

    /**
     * Delete document
     */
    async deleteDocument(collectionName, docId) {
        if (!this.isInitialized) {
            await this.initialize();
        }
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const collection = this.mockData[collectionName] || [];
                const index = collection.findIndex(item => item.id === docId);
                
                if (index !== -1) {
                    const deletedDoc = this.mockData[collectionName].splice(index, 1)[0];
                    resolve(deletedDoc);
                } else {
                    resolve(null);
                }
            }, 100);
        });
    }

    // Specific methods for the telemedicine app

    /**
     * Get patient records
     */
    async getPatientRecords() {
        return this.getCollection('records');
    }

    /**
     * Add patient record
     */
    async addPatientRecord(recordData) {
        return this.addDocument('records', recordData);
    }

    /**
     * Update patient record
     */
    async updatePatientRecord(recordId, recordData) {
        return this.updateDocument('records', recordId, recordData);
    }

    /**
     * Delete patient record
     */
    async deletePatientRecord(recordId) {
        return this.deleteDocument('records', recordId);
    }

    /**
     * Get medicines
     */
    async getMedicines() {
        return this.getCollection('medicines');
    }

    /**
     * Add medicine
     */
    async addMedicine(medicineData) {
        return this.addDocument('medicines', medicineData);
    }

    /**
     * Update medicine
     */
    async updateMedicine(medicineId, medicineData) {
        return this.updateDocument('medicines', medicineId, medicineData);
    }

    /**
     * Get symptom checks
     */
    async getSymptomChecks() {
        return this.getCollection('symptoms');
    }

    /**
     * Add symptom check
     */
    async addSymptomCheck(symptomData) {
        return this.addDocument('symptoms', symptomData);
    }

    /**
     * Get consultations
     */
    async getConsultations() {
        return this.getCollection('consultations');
    }

    /**
     * Add consultation
     */
    async addConsultation(consultationData) {
        return this.addDocument('consultations', consultationData);
    }

    /**
     * Get maternal records
     */
    async getMaternalRecords() {
        return this.getCollection('maternal');
    }

    /**
     * Add maternal record
     */
    async addMaternalRecord(maternalData) {
        return this.addDocument('maternal', maternalData);
    }

    /**
     * Get menstrual records
     */
    async getMenstrualRecords() {
        return this.getCollection('menstrual');
    }

    /**
     * Add menstrual record
     */
    async addMenstrualRecord(menstrualData) {
        return this.addDocument('menstrual', menstrualData);
    }

    /**
     * Search records by query
     */
    async searchRecords(query, collectionName = 'records') {
        const collection = await this.getCollection(collectionName);
        const searchTerm = query.toLowerCase();
        
        return collection.filter(item => {
            return Object.values(item).some(value => 
                typeof value === 'string' && value.toLowerCase().includes(searchTerm)
            );
        });
    }

    /**
     * Get user preferences
     */
    async getUserPreferences() {
        const user = this.getCurrentUser();
        if (!user) return null;
        
        return {
            language: 'en',
            notifications: true,
            theme: 'light'
        };
    }

    /**
     * Update user preferences
     */
    async updateUserPreferences(preferences) {
        const user = this.getCurrentUser();
        if (!user) throw new Error('User not authenticated');
        
        // In a real app, this would update the user's preferences in Firestore
        console.log('User preferences updated:', preferences);
        return true;
    }
}

// Create a singleton instance
const firebaseService = new FirebaseService();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FirebaseService;
} else {
    // Make available globally
    window.FirebaseService = FirebaseService;
    window.firebaseService = firebaseService;
}
