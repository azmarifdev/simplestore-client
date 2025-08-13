import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// Types
interface RequestMetadata {
    startTime: number;
}

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
    metadata?: RequestMetadata;
    _retry?: boolean;
}

interface CustomError {
    message: string;
    status: number;
    data: unknown;
    original: AxiosError;
}

interface UserData {
    name?: string;
    email: string;
    password?: string;
}

interface LoginCredentials {
    email: string;
    password: string;
}

interface OrderData {
    items: Array<{
        productId: string;
        quantity: number;
        price: number;
    }>;
    totalAmount: number;
    shippingAddress: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
    };
}

// Environment configuration
const config = {
    BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'https://simplestore-server-np5o.vercel.app',
    TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000'),
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000,
};

// Create axios instance
class ApiService {
    private client: AxiosInstance;
    private retryCount: Map<string, number> = new Map();

    constructor() {
        this.client = axios.create({
            baseURL: config.BASE_URL,
            timeout: config.TIMEOUT,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    private setupInterceptors() {
        // Request interceptor
        this.client.interceptors.request.use(
            (config) => {
                // Add timestamp for request tracking (using any to extend config)
                (config as unknown as { metadata?: RequestMetadata }).metadata = { startTime: Date.now() };

                // Add auth token if available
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

        // Response interceptor
        this.client.interceptors.response.use(
            (response) => {
                // Calculate request duration
                const metadata = (response.config as unknown as { metadata?: RequestMetadata }).metadata;
                const duration = metadata ? Date.now() - metadata.startTime : 0;
                console.log(`API Request to ${response.config.url} took ${duration}ms`);

                return response;
            },
            async (error) => {
                const originalRequest = error.config;

                // Handle retry logic
                if (this.shouldRetry(error) && !originalRequest._retry) {
                    const retryCount = this.retryCount.get(originalRequest.url) || 0;

                    if (retryCount < config.RETRY_ATTEMPTS) {
                        originalRequest._retry = true;
                        this.retryCount.set(originalRequest.url, retryCount + 1);

                        // Wait before retry
                        await this.delay(config.RETRY_DELAY * Math.pow(2, retryCount));

                        return this.client(originalRequest);
                    }
                }

                // Clear retry count on final failure
                this.retryCount.delete(originalRequest.url);

                return Promise.reject(this.handleError(error));
            },
        );
    }

    private shouldRetry(error: AxiosError): boolean {
        return (
            error.code === 'NETWORK_ERROR' ||
            error.code === 'TIMEOUT' ||
            (error.response?.status !== undefined && error.response.status >= 500)
        );
    }

    private delay(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    private handleError(error: AxiosError): CustomError {
        const customError: CustomError = {
            message: 'An error occurred',
            status: 0,
            data: null,
            original: error,
        };

        if (error.response) {
            // Server responded with error status
            const responseData = error.response.data as Record<string, unknown>;
            customError.message = (responseData?.message as string) || 'Server error';
            customError.status = error.response.status;
            customError.data = error.response.data;
        } else if (error.request) {
            // Request was made but no response received
            customError.message = 'Network error - please check your connection';
        } else {
            // Something else happened
            customError.message = error.message;
        }

        return customError;
    }

    // Generic HTTP methods
    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.get(url, config);
        return response.data;
    }

    async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.post(url, data, config);
        return response.data;
    }

    async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.put(url, data, config);
        return response.data;
    }

    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.delete(url, config);
        return response.data;
    }
}

// Create single instance
const apiService = new ApiService();

// Product API methods
export const productAPI = {
    getAll: () => apiService.get('/api/products'),
    getById: (id: string) => apiService.get(`/api/products/${id}`),
    getFeatured: () => apiService.get('/api/products?featured=true'),
    getByCategory: (category: string) => apiService.get(`/api/products?category=${category}`),
    search: (query: string) => apiService.get(`/api/products/search?q=${query}`),
};

// User API methods
export const userAPI = {
    register: (userData: UserData) => apiService.post('/api/auth/register', userData),
    login: (credentials: LoginCredentials) => apiService.post('/api/auth/login', credentials),
    getProfile: () => apiService.get('/api/auth/profile'),
    updateProfile: (userData: Partial<UserData>) => apiService.put('/api/auth/profile', userData),
};

// Order API methods
export const orderAPI = {
    create: (orderData: OrderData) => apiService.post('/api/orders', orderData),
    getById: (id: string) => apiService.get(`/api/orders/${id}`),
    getUserOrders: () => apiService.get('/api/orders/user'),
    updateStatus: (id: string, status: string) => apiService.put(`/api/orders/${id}`, { status }),
};

export default apiService;
