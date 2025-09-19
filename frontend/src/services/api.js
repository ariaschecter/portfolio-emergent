import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config?.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    
    // Handle common error cases
    if (error.response?.status === 404) {
      console.warn('Resource not found');
    } else if (error.response?.status >= 500) {
      console.error('Server error');
    }
    
    return Promise.reject(error);
  }
);

// Profile API
export const profileAPI = {
  getProfile: () => api.get('/profile'),
  updateProfile: (data) => api.put('/profile', data),
  createProfile: (data) => api.post('/profile', data),
};

// Experience API
export const experienceAPI = {
  getExperiences: () => api.get('/experiences'),
  createExperience: (data) => api.post('/experiences', data),
  updateExperience: (id, data) => api.put(`/experiences/${id}`, data),
  deleteExperience: (id) => api.delete(`/experiences/${id}`),
};

// Education API
export const educationAPI = {
  getEducation: () => api.get('/education'),
  createEducation: (data) => api.post('/education', data),
  updateEducation: (id, data) => api.put(`/education/${id}`, data),
  deleteEducation: (id) => api.delete(`/education/${id}`),
};

// Skills API
export const skillsAPI = {
  getSkills: () => api.get('/skills'), // Returns grouped by category
  getSkillsFlat: () => api.get('/skills/flat'), // Returns flat array
  createSkill: (data) => api.post('/skills', data),
  updateSkill: (id, data) => api.put(`/skills/${id}`, data),
  deleteSkill: (id) => api.delete(`/skills/${id}`),
};

// Testimonials API (not implemented in backend yet, keeping for future)
export const testimonialsAPI = {
  getTestimonials: () => api.get('/testimonials'),
  createTestimonial: (data) => api.post('/testimonials', data),
  updateTestimonial: (id, data) => api.put(`/testimonials/${id}`, data),
  deleteTestimonial: (id) => api.delete(`/testimonials/${id}`),
};

// Awards API (not implemented in backend yet, keeping for future)
export const awardsAPI = {
  getAwards: () => api.get('/awards'),
  createAward: (data) => api.post('/awards', data),
  updateAward: (id, data) => api.put(`/awards/${id}`, data),
  deleteAward: (id) => api.delete(`/awards/${id}`),
};

// Portfolio/Projects API (not implemented in backend yet, keeping for future)
export const portfolioAPI = {
  getProjects: () => api.get('/portfolio'),
  getFeaturedProjects: () => api.get('/portfolio/featured'),
  createProject: (data) => api.post('/portfolio', data),
  updateProject: (id, data) => api.put(`/portfolio/${id}`, data),
  deleteProject: (id) => api.delete(`/portfolio/${id}`),
};

// Blog API (not implemented in backend yet, keeping for future)
export const blogAPI = {
  getPosts: (params) => api.get('/blog', { params }),
  getPost: (id) => api.get(`/blog/${id}`),
  createPost: (data) => api.post('/blog', data),
  updatePost: (id, data) => api.put(`/blog/${id}`, data),
  deletePost: (id) => api.delete(`/blog/${id}`),
};

// Contact API
export const contactAPI = {
  sendMessage: (data) => api.post('/contact', data),
  getMessages: () => api.get('/contact/messages'), // Admin only
  markAsRead: (id) => api.put(`/contact/messages/${id}/read`),
};

// Health check API
export const healthAPI = {
  ping: () => api.get('/'),
  health: () => api.get('/health'),
};

export default api;