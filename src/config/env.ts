export const config = {
    BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000',
    API_TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000'),
    APP_ENV: process.env.NODE_ENV || 'development',
    APP_NAME: 'Ecommerce Store',
    APP_VERSION: '1.0.0',
};

export const apiConfig = {
    baseURL: config.BASE_URL,
    timeout: config.API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
};

// API Endpoints
export const endpoints = {
    auth: {
        login: '/api/auth/login',
        register: '/api/auth/register',
        verify: '/api/auth/verify',
    },
    products: {
        getAll: '/api/products',
        getById: (id: string) => `/api/products/${id}`,
        search: '/api/products/search',
    },
    orders: {
        create: '/api/orders',
        getAll: '/api/orders',
        getById: (id: string) => `/api/orders/${id}`,
        getUserOrders: '/api/orders/user',
    },
    users: {
        profile: '/api/users/profile',
        update: '/api/users/update',
    },
};
