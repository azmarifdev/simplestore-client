import axios, { AxiosResponse } from 'axios';
import { config, endpoints } from './env';

// Create axios instance with base configuration
const apiClient = axios.create({
    baseURL: config.BASE_URL,
    timeout: config.API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    },
);

// Auth services
export const authService = {
    login: async (email: string, password: string): Promise<AxiosResponse> => {
        return apiClient.post(endpoints.auth.login, { email, password });
    },

    register: async (username: string, email: string, password: string): Promise<AxiosResponse> => {
        return apiClient.post(endpoints.auth.register, { username, email, password });
    },

    verifyToken: async (): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.auth.verify);
    },
};

// Product services
export const productService = {
    getAll: async (): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.products.getAll);
    },

    getById: async (id: string): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.products.getById(id));
    },

    search: async (query: string): Promise<AxiosResponse> => {
        return apiClient.get(`${endpoints.products.search}?q=${query}`);
    },
};

// Order services
export const orderService = {
    create: async (orderData: Record<string, unknown>): Promise<AxiosResponse> => {
        return apiClient.post(endpoints.orders.create, orderData);
    },

    getAll: async (): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.orders.getAll);
    },

    getById: async (id: string): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.orders.getById(id));
    },

    getUserOrders: async (): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.orders.getUserOrders);
    },
};

// User services
export const userService = {
    getProfile: async (): Promise<AxiosResponse> => {
        return apiClient.get(endpoints.users.profile);
    },

    updateProfile: async (userData: Record<string, unknown>): Promise<AxiosResponse> => {
        return apiClient.put(endpoints.users.update, userData);
    },
};

export default apiClient;
