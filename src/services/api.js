import axios from 'axios';
import { vendors, pricingData, legalGuideArticles, states, documentTypes, faqs } from './mockData';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Simulated API delay for realistic behavior
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions (replace with real API calls when backend is ready)

export const apiService = {
  // Vendors
  getVendors: async (filters = {}) => {
    await delay();
    let filteredVendors = [...vendors];
    
    if (filters.state) {
      filteredVendors = filteredVendors.filter(v => v.state === filters.state);
    }
    
    if (filters.services && filters.services.length > 0) {
      filteredVendors = filteredVendors.filter(v =>
        filters.services.some(service => v.services.includes(service))
      );
    }
    
    return { data: filteredVendors };
  },

  getVendorById: async (id) => {
    await delay();
    const vendor = vendors.find(v => v.id === parseInt(id));
    if (!vendor) {
      throw new Error('Vendor not found');
    }
    return { data: vendor };
  },

  // Pricing
  getPricingByState: async (stateId) => {
    await delay();
    const pricing = pricingData[stateId] || pricingData.maharashtra;
    return { data: pricing };
  },

  // Legal Guide
  getLegalArticles: async (category = null) => {
    await delay();
    let articles = [...legalGuideArticles];
    
    if (category) {
      articles = articles.filter(a => a.category === category);
    }
    
    return { data: articles };
  },

  getArticleById: async (id) => {
    await delay();
    const article = legalGuideArticles.find(a => a.id === parseInt(id));
    if (!article) {
      throw new Error('Article not found');
    }
    return { data: article };
  },

  // States and Document Types
  getStates: async () => {
    await delay(200);
    return { data: states };
  },

  getDocumentTypes: async () => {
    await delay(200);
    return { data: documentTypes };
  },

  // FAQs
  getFAQs: async () => {
    await delay(300);
    return { data: faqs };
  },

  // Contact Form
  submitContactForm: async (formData) => {
    await delay(1000);
    console.log('Contact form submitted:', formData);
    // In production, this would send to backend
    return { 
      data: { 
        success: true, 
        message: 'Thank you for contacting us. We will get back to you soon!' 
      } 
    };
  },

  // Vendor Onboarding
  submitVendorApplication: async (applicationData) => {
    await delay(1500);
    console.log('Vendor application submitted:', applicationData);
    // In production, this would send to backend
    return { 
      data: { 
        success: true, 
        message: 'Your application has been received. Our team will review it and contact you within 2-3 business days.' 
      } 
    };
  },

  // Search
  searchStampPapers: async (searchParams) => {
    await delay(800);
    console.log('Search params:', searchParams);
    
    // Mock search results based on state and document type
    const { state, documentType } = searchParams;
    let results = [...vendors];
    
    if (state) {
      results = results.filter(v => v.state === state);
    }
    
    return { 
      data: {
        vendors: results,
        pricing: pricingData[state] || pricingData.maharashtra
      }
    };
  },
};

// Interceptors for future authentication and error handling
api.interceptors.request.use(
  (config) => {
    // Add auth token here when implemented
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;