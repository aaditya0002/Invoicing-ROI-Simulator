import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const simulationAPI = {
  /**
   * Calculate ROI simulation
   */
  calculate: async (inputData) => {
    try {
      const response = await api.post('/simulation/calculate', inputData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to calculate ROI');
    }
  },

  /**
   * Get sample calculation
   */
  getSample: async () => {
    try {
      const response = await api.get('/simulation/sample');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get sample data');
    }
  },
};

export const scenarioAPI = {
  /**
   * Save a new scenario
   */
  save: async (scenarioData) => {
    try {
      const response = await api.post('/scenarios', scenarioData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to save scenario');
    }
  },

  /**
   * Get all scenarios
   */
  getAll: async () => {
    try {
      const response = await api.get('/scenarios');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to load scenarios');
    }
  },

  /**
   * Get specific scenario
   */
  getById: async (id) => {
    try {
      const response = await api.get(`/scenarios/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to load scenario');
    }
  },

  /**
   * Delete scenario
   */
  delete: async (id) => {
    try {
      const response = await api.delete(`/scenarios/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete scenario');
    }
  },
};

export const reportAPI = {
  /**
   * Generate PDF report
   */
  generatePDF: async (email, scenarioId = null, scenarioData = null) => {
    try {
      const payload = { email };
      if (scenarioId) payload.scenario_id = scenarioId;
      if (scenarioData) payload.scenario_data = scenarioData;

      const response = await api.post('/reports/generate', payload, {
        responseType: 'blob',
      });

      // Create blob URL for download
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      
      // Trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `ROI-Report-${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to generate report');
    }
  },

  /**
   * Preview report HTML
   */
  previewHTML: async (scenarioId) => {
    try {
      const response = await api.get(`/reports/preview/${scenarioId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to preview report');
    }
  },
};

export default api;