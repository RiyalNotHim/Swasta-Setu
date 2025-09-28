/**
 * Translation utilities for multi-language support
 */

const translations = {
    en: {
        home: {
            title: "Telemedicine",
            getStarted: "Get Started",
            translate: "Translate",
            emergency: "Emergency"
        },
        menu: {
            appName: "स्वास्थSetu",
            tagline: "आपका स्वास्थ्य, हमारी प्राथमिकता",
            consultations: "Doctor Consultations",
            records: "Records",
            pharmacy: "Nearest Pharmacy",
            symptoms: "AI Symptom Checker",
            maternal: "Maternal & Child Care",
            menstrual: "Menstrual Hygiene",
            home: "Home",
            ai: "AI",
            profile: "Profile"
        },
        symptoms: {
            title: "AI Symptom Checker",
            hindiHeading: "आपके लक्षण बताएं",
            placeholder: "Enter your symptoms (e.g., fever, cough, headache)",
            checkButton: "Check Symptoms",
            loading: "Please wait...",
            resultTitle: "Result",
            condition: "Condition",
            advice: "Advice",
            medicines: "Medicines"
        },
        records: {
            title: "Patient Records",
            subtitle: "View your medical history and treatment records",
            symptoms: "Symptoms",
            diagnosis: "Diagnosis",
            medicines: "Medicines",
            nextVisit: "Next Visit",
            emptyMessage: "No records found"
        },
        medicines: {
            title: "Suggested Medicines",
            subtitle: "View your prescribed medications and dosage information",
            dose: "Dose",
            availability: "Availability",
            expiry: "Expiry Date",
            takeButton: "Take",
            takeAlert: "Take medicine",
            emptyMessage: "No medicines prescribed"
        },
        consultations: {
            title: "Doctor Consultations",
            subtitle: "Connect with qualified healthcare professionals for remote consultations and medical advice.",
            videoTitle: "Video Consultations",
            videoDescription: "Schedule face-to-face video calls with doctors for comprehensive medical consultations.",
            chatTitle: "Chat Support",
            chatDescription: "Get instant medical advice through secure chat with healthcare professionals.",
            appointmentTitle: "Appointment Booking",
            appointmentDescription: "Easily book appointments with specialists based on your medical needs."
        },
        maternal: {
            title: "Maternal & Child Care",
            subtitle: "Comprehensive healthcare support for expecting mothers and children with specialized care programs.",
            prenatalTitle: "Prenatal Care",
            prenatalDescription: "Regular check-ups and monitoring for expecting mothers throughout pregnancy.",
            postnatalTitle: "Postnatal Support",
            postnatalDescription: "Comprehensive care and guidance for new mothers and their newborns.",
            childTitle: "Child Development",
            childDescription: "Track and support your child's growth and development milestones."
        },
        menstrual: {
            title: "Menstrual Hygiene",
            subtitle: "Educational resources and support for menstrual health and hygiene management.",
            hygieneTitle: "Hygiene Education",
            hygieneDescription: "Learn about proper menstrual hygiene practices and health management.",
            cycleTitle: "Cycle Tracking",
            cycleDescription: "Track your menstrual cycle and get personalized health insights.",
            expertTitle: "Expert Consultation",
            expertDescription: "Connect with gynecologists for specialized menstrual health advice."
        },
        common: {
            back: "Back",
            home: "Home",
            settings: "Settings",
            profile: "Profile",
            notifications: "Notifications",
            language: "Language",
            emergency: "Emergency",
            loading: "Loading...",
            error: "Error",
            success: "Success",
            warning: "Warning",
            info: "Information"
        }
    },
    hi: {
        home: {
            title: "टेलीमेडिसिन",
            getStarted: "शुरू करें",
            translate: "अनुवाद",
            emergency: "आपातकाल"
        },
        menu: {
            appName: "स्वास्थSetu",
            tagline: "आपका स्वास्थ्य, हमारी प्राथमिकता",
            consultations: "डॉक्टर परामर्श",
            records: "रिकॉर्ड",
            pharmacy: "निकटतम फार्मेसी",
            symptoms: "AI लक्षण जांचकर्ता",
            maternal: "मातृ एवं बाल देखभाल",
            menstrual: "मासिक धर्म स्वच्छता",
            home: "होम",
            ai: "AI",
            profile: "प्रोफाइल"
        },
        symptoms: {
            title: "AI लक्षण जांचकर्ता",
            hindiHeading: "आपके लक्षण बताएं",
            placeholder: "अपने लक्षण दर्ज करें (जैसे, बुखार, खांसी, सिरदर्द)",
            checkButton: "लक्षण जांचें",
            loading: "कृपया प्रतीक्षा करें...",
            resultTitle: "परिणाम",
            condition: "स्थिति",
            advice: "सलाह",
            medicines: "दवाएं"
        },
        records: {
            title: "रोगी रिकॉर्ड",
            subtitle: "अपना चिकित्सा इतिहास और उपचार रिकॉर्ड देखें",
            symptoms: "लक्षण",
            diagnosis: "निदान",
            medicines: "दवाएं",
            nextVisit: "अगली यात्रा",
            emptyMessage: "कोई रिकॉर्ड नहीं मिला"
        },
        medicines: {
            title: "सुझाई गई दवाएं",
            subtitle: "अपनी निर्धारित दवाएं और खुराक की जानकारी देखें",
            dose: "खुराक",
            availability: "उपलब्धता",
            expiry: "समाप्ति तिथि",
            takeButton: "लें",
            takeAlert: "दवा लें",
            emptyMessage: "कोई दवा निर्धारित नहीं"
        },
        consultations: {
            title: "डॉक्टर परामर्श",
            subtitle: "दूरस्थ परामर्श और चिकित्सा सलाह के लिए योग्य स्वास्थ्य पेशेवरों से जुड़ें।",
            videoTitle: "वीडियो परामर्श",
            videoDescription: "व्यापक चिकित्सा परामर्श के लिए डॉक्टरों के साथ आमने-सामने वीडियो कॉल शेड्यूल करें।",
            chatTitle: "चैट सहायता",
            chatDescription: "स्वास्थ्य पेशेवरों के साथ सुरक्षित चैट के माध्यम से तत्काल चिकित्सा सलाह प्राप्त करें।",
            appointmentTitle: "अपॉइंटमेंट बुकिंग",
            appointmentDescription: "अपनी चिकित्सा आवश्यकताओं के आधार पर विशेषज्ञों के साथ आसानी से अपॉइंटमेंट बुक करें।"
        },
        maternal: {
            title: "मातृ एवं बाल देखभाल",
            subtitle: "विशेष देखभाल कार्यक्रमों के साथ गर्भवती माताओं और बच्चों के लिए व्यापक स्वास्थ्य सेवा सहायता।",
            prenatalTitle: "प्रसवपूर्व देखभाल",
            prenatalDescription: "गर्भावस्था के दौरान गर्भवती माताओं के लिए नियमित जांच और निगरानी।",
            postnatalTitle: "प्रसवोत्तर सहायता",
            postnatalDescription: "नई माताओं और उनके नवजात शिशुओं के लिए व्यापक देखभाल और मार्गदर्शन।",
            childTitle: "बाल विकास",
            childDescription: "अपने बच्चे के विकास और विकास के मील के पत्थर को ट्रैक और सहायता करें।"
        },
        menstrual: {
            title: "मासिक धर्म स्वच्छता",
            subtitle: "मासिक धर्म स्वास्थ्य और स्वच्छता प्रबंधन के लिए शैक्षिक संसाधन और सहायता।",
            hygieneTitle: "स्वच्छता शिक्षा",
            hygieneDescription: "उचित मासिक धर्म स्वच्छता प्रथाओं और स्वास्थ्य प्रबंधन के बारे में जानें।",
            cycleTitle: "चक्र ट्रैकिंग",
            cycleDescription: "अपने मासिक धर्म चक्र को ट्रैक करें और व्यक्तिगत स्वास्थ्य अंतर्दृष्टि प्राप्त करें।",
            expertTitle: "विशेषज्ञ परामर्श",
            expertDescription: "विशिष्ट मासिक धर्म स्वास्थ्य सलाह के लिए स्त्री रोग विशेषज्ञों से जुड़ें।"
        },
        common: {
            back: "वापस",
            home: "होम",
            settings: "सेटिंग्स",
            profile: "प्रोफाइल",
            notifications: "सूचनाएं",
            language: "भाषा",
            emergency: "आपातकाल",
            loading: "लोड हो रहा है...",
            error: "त्रुटि",
            success: "सफलता",
            warning: "चेतावनी",
            info: "जानकारी"
        }
    },
    pa: {
        home: {
            title: "ਟੈਲੀਮੈਡੀਸਨ",
            getStarted: "ਸ਼ੁਰੂ ਕਰੋ",
            translate: "ਅਨੁਵਾਦ",
            emergency: "ਐਮਰਜੈਂਸੀ"
        },
        menu: {
            appName: "ਸਵਾਸਥSetu",
            tagline: "ਤੁਹਾਡੀ ਸਿਹਤ, ਸਾਡੀ ਪ੍ਰਾਥਮਿਕਤਾ",
            consultations: "ਡਾਕਟਰ ਸਲਾਹ",
            records: "ਰਿਕਾਰਡ",
            pharmacy: "ਨੇੜਲੀ ਫਾਰਮੇਸੀ",
            symptoms: "AI ਲੱਛਣ ਜਾਂਚਕ",
            maternal: "ਮਾਤਾ ਅਤੇ ਬਾਲ ਦੇਖਭਾਲ",
            menstrual: "ਮਾਹਵਾਰੀ ਸਫਾਈ",
            home: "ਹੋਮ",
            ai: "AI",
            profile: "ਪ੍ਰੋਫਾਈਲ"
        },
        symptoms: {
            title: "AI ਲੱਛਣ ਜਾਂਚਕ",
            hindiHeading: "ਆਪਣੇ ਲੱਛਣ ਦੱਸੋ",
            placeholder: "ਆਪਣੇ ਲੱਛਣ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ, ਬੁਖਾਰ, ਖੰਘ, ਸਿਰ ਦਰਦ)",
            checkButton: "ਲੱਛਣ ਜਾਂਚੋ",
            loading: "ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ...",
            resultTitle: "ਨਤੀਜਾ",
            condition: "ਸਥਿਤੀ",
            advice: "ਸਲਾਹ",
            medicines: "ਦਵਾਈਆਂ"
        },
        records: {
            title: "ਮਰੀਜ਼ ਰਿਕਾਰਡ",
            subtitle: "ਆਪਣਾ ਮੈਡੀਕਲ ਇਤਿਹਾਸ ਅਤੇ ਇਲਾਜ ਰਿਕਾਰਡ ਦੇਖੋ",
            symptoms: "ਲੱਛਣ",
            diagnosis: "ਨਿਦਾਨ",
            medicines: "ਦਵਾਈਆਂ",
            nextVisit: "ਅਗਲੀ ਮੁਲਾਕਾਤ",
            emptyMessage: "ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ"
        },
        medicines: {
            title: "ਸੁਝਾਈਆਂ ਗਈਆਂ ਦਵਾਈਆਂ",
            subtitle: "ਆਪਣੀਆਂ ਨਿਰਧਾਰਿਤ ਦਵਾਈਆਂ ਅਤੇ ਖੁਰਾਕ ਦੀ ਜਾਣਕਾਰੀ ਦੇਖੋ",
            dose: "ਖੁਰਾਕ",
            availability: "ਉਪਲਬਧਤਾ",
            expiry: "ਸਮਾਪਤੀ ਤਾਰੀਖ",
            takeButton: "ਲਓ",
            takeAlert: "ਦਵਾਈ ਲਓ",
            emptyMessage: "ਕੋਈ ਦਵਾਈ ਨਿਰਧਾਰਿਤ ਨਹੀਂ"
        },
        consultations: {
            title: "ਡਾਕਟਰ ਸਲਾਹ",
            subtitle: "ਦੂਰ-ਦੂਰ ਸਲਾਹ ਅਤੇ ਮੈਡੀਕਲ ਸਲਾਹ ਲਈ ਯੋਗ ਸਿਹਤ ਪੇਸ਼ੇਵਰਾਂ ਨਾਲ ਜੁੜੋ।",
            videoTitle: "ਵੀਡੀਓ ਸਲਾਹ",
            videoDescription: "ਵਿਆਪਕ ਮੈਡੀਕਲ ਸਲਾਹ ਲਈ ਡਾਕਟਰਾਂ ਨਾਲ ਆਮਨੇ-ਸਾਮਨੇ ਵੀਡੀਓ ਕਾਲ ਸ਼ੈਡਿਊਲ ਕਰੋ।",
            chatTitle: "ਚੈਟ ਸਹਾਇਤਾ",
            chatDescription: "ਸੁਰੱਖਿਤ ਚੈਟ ਦੁਆਰਾ ਸਿਹਤ ਪੇਸ਼ੇਵਰਾਂ ਤੋਂ ਤੁਰੰਤ ਮੈਡੀਕਲ ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰੋ।",
            appointmentTitle: "ਅਪਾਇੰਟਮੈਂਟ ਬੁਕਿੰਗ",
            appointmentDescription: "ਆਪਣੀਆਂ ਮੈਡੀਕਲ ਲੋੜਾਂ ਦੇ ਆਧਾਰ 'ਤੇ ਵਿਸ਼ੇਸ਼ਜਾਂ ਨਾਲ ਆਸਾਨੀ ਨਾਲ ਅਪਾਇੰਟਮੈਂਟ ਬੁਕ ਕਰੋ।"
        },
        maternal: {
            title: "ਮਾਤਾ ਅਤੇ ਬਾਲ ਦੇਖਭਾਲ",
            subtitle: "ਵਿਸ਼ੇਸ਼ ਦੇਖਭਾਲ ਪ੍ਰੋਗਰਾਮਾਂ ਦੇ ਨਾਲ ਗਰਭਵਤੀ ਮਾਤਾਵਾਂ ਅਤੇ ਬੱਚਿਆਂ ਲਈ ਵਿਆਪਕ ਸਿਹਤ ਸੇਵਾ ਸਹਾਇਤਾ।",
            prenatalTitle: "ਪ੍ਰਸਵ-ਪੂਰਵ ਦੇਖਭਾਲ",
            prenatalDescription: "ਗਰਭਾਵਸਥਾ ਦੌਰਾਨ ਗਰਭਵਤੀ ਮਾਤਾਵਾਂ ਲਈ ਨਿਯਮਿਤ ਜਾਂਚ ਅਤੇ ਨਿਗਰਾਨੀ।",
            postnatalTitle: "ਪ੍ਰਸਵੋਤਰ ਸਹਾਇਤਾ",
            postnatalDescription: "ਨਵੀਆਂ ਮਾਤਾਵਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਨਵਜਾਤ ਬੱਚਿਆਂ ਲਈ ਵਿਆਪਕ ਦੇਖਭਾਲ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ।",
            childTitle: "ਬਾਲ ਵਿਕਾਸ",
            childDescription: "ਆਪਣੇ ਬੱਚੇ ਦੇ ਵਿਕਾਸ ਅਤੇ ਵਿਕਾਸ ਦੇ ਮੀਲ ਪੱਥਰਾਂ ਨੂੰ ਟ੍ਰੈਕ ਅਤੇ ਸਹਾਇਤਾ ਕਰੋ।"
        },
        menstrual: {
            title: "ਮਾਹਵਾਰੀ ਸਫਾਈ",
            subtitle: "ਮਾਹਵਾਰੀ ਸਿਹਤ ਅਤੇ ਸਫਾਈ ਪ੍ਰਬੰਧਨ ਲਈ ਸਿੱਖਿਆਤਮਕ ਸਰੋਤ ਅਤੇ ਸਹਾਇਤਾ।",
            hygieneTitle: "ਸਫਾਈ ਸਿੱਖਿਆ",
            hygieneDescription: "ਉਚਿਤ ਮਾਹਵਾਰੀ ਸਫਾਈ ਅਭਿਆਸਾਂ ਅਤੇ ਸਿਹਤ ਪ੍ਰਬੰਧਨ ਬਾਰੇ ਸਿੱਖੋ।",
            cycleTitle: "ਚੱਕਰ ਟ੍ਰੈਕਿੰਗ",
            cycleDescription: "ਆਪਣੇ ਮਾਹਵਾਰੀ ਚੱਕਰ ਨੂੰ ਟ੍ਰੈਕ ਕਰੋ ਅਤੇ ਨਿੱਜੀ ਸਿਹਤ ਅੰਤਰਦ੍ਰਿਸ਼ਟੀ ਪ੍ਰਾਪਤ ਕਰੋ।",
            expertTitle: "ਵਿਸ਼ੇਸ਼ਜ ਸਲਾਹ",
            expertDescription: "ਵਿਸ਼ੇਸ਼ ਮਾਹਵਾਰੀ ਸਿਹਤ ਸਲਾਹ ਲਈ ਗਾਇਨੀਕੋਲੋਜਿਸਟਾਂ ਨਾਲ ਜੁੜੋ।"
        },
        common: {
            back: "ਵਾਪਸ",
            home: "ਹੋਮ",
            settings: "ਸੈਟਿੰਗਾਂ",
            profile: "ਪ੍ਰੋਫਾਈਲ",
            notifications: "ਸੂਚਨਾਵਾਂ",
            language: "ਭਾਸ਼ਾ",
            emergency: "ਐਮਰਜੈਂਸੀ",
            loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
            error: "ਗਲਤੀ",
            success: "ਸਫਲਤਾ",
            warning: "ਚੇਤਾਵਨੀ",
            info: "ਜਾਣਕਾਰੀ"
        }
    }
};

/**
 * Get translation for a given key and language
 * @param {string} key - Translation key (e.g., 'home.title')
 * @param {string} language - Language code (e.g., 'en', 'hi', 'pa')
 * @returns {string} Translated text
 */
function getTranslation(key, language = 'en') {
    const keys = key.split('.');
    let value = translations[language] || translations['en'];
    
    for (const k of keys) {
        value = value?.[k];
        if (!value) break;
    }
    
    return value || key;
}

/**
 * Get all translations for a given language
 * @param {string} language - Language code
 * @returns {object} All translations for the language
 */
function getAllTranslations(language = 'en') {
    return translations[language] || translations['en'];
}

/**
 * Check if a language is supported
 * @param {string} language - Language code to check
 * @returns {boolean} True if language is supported
 */
function isLanguageSupported(language) {
    return language in translations;
}

/**
 * Get list of supported languages
 * @returns {array} Array of supported language codes
 */
function getSupportedLanguages() {
    return Object.keys(translations);
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getTranslation,
        getAllTranslations,
        isLanguageSupported,
        getSupportedLanguages,
        translations
    };
}
