import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authService = {
  register: async (data: { email: string; username: string; password: string; full_name?: string }) => {
    const response = await api.post('/auth/register', data);
    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token);
    }
    return response.data;
  },

  login: async (username: string, password: string) => {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Post endpoints
export const postService = {
  createPost: async (data: {
    content: string;
    image_urls?: string[];
    platforms: string[];
  }) => {
    const response = await api.post('/posts/create', data);
    return response.data;
  },

  updatePost: async (postId: string, data: {
    content: string;
    image_urls?: string[];
    platforms: string[];
  }) => {
    const response = await api.put(`/posts/${postId}`, data);
    return response.data;
  },

  deletePost: async (postId: string) => {
    const response = await api.delete(`/posts/${postId}`);
    return response.data;
  },

  getMyPosts: async (skip = 0, limit = 20) => {
    const response = await api.get(`/posts/my-posts?skip=${skip}&limit=${limit}`);
    return response.data;
  },

  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/posts/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
};

// Social media endpoints
export const socialMediaService = {
  getConnectedAccounts: async () => {
    const response = await api.get('/social-media/accounts');
    return response.data;
  },

  getSupportedPlatforms: async () => {
    const response = await api.get('/social-media/supported-platforms');
    return response.data;
  },

  connectAccount: async (platform: string, data?: any) => {
    const response = await api.post(`/social-media/connect/${platform}`, data || {});
    return response.data;
  },

  disconnectAccount: async (platform: string) => {
    const response = await api.delete(`/social-media/disconnect/${platform}`);
    return response.data;
  },
};

// Legacy alias for backward compatibility
export const socialService = socialMediaService;

// Onboarding endpoints
export const onboardingService = {
  startOnboarding: async () => {
    const response = await api.post('/onboarding/start');
    return response.data;
  },

  getStatus: async () => {
    const response = await api.get('/onboarding/status');
    return response.data;
  },

  completeOnboarding: async () => {
    const response = await api.post('/onboarding/complete');
    return response.data;
  },
};

// User endpoints
export const userService = {
  getProfile: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },

  updateProfile: async (data: { full_name?: string; avatar_url?: string; bio?: string }) => {
    const response = await api.put('/users/me', data);
    return response.data;
  },
};
