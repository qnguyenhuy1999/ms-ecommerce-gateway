
const config = {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
}

const SERVICES_URL = {
    AUTH: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
    USER: process.env.USER_SERVICE_URL || 'http://localhost:3002',
    PRODUCT: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3003',
    ORDER: process.env.ORDER_SERVICE_URL || 'http://localhost:3004',
    PAYMENT: process.env.PAYMENT_SERVICE_URL || 'http://localhost:3005',
    INVENTORY: process.env.INVENTORY_SERVICE_URL || 'http://localhost:3006',
    ADMINISTRATION: process.env.ADMINISTRATION_SERVICE_URL || 'http://localhost:3007',
    NOTIFICATION: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3008',
}

const corsOptions = {
    origin: 'https://example.com', // Allow requests from example.com
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'], // Allow specific headers
    exposedHeaders: ['X-Custom-Header'], // Expose a custom header
};

const jwtSecret = process.env.JWT_SECRET || 'dummySecretKey';

export { config, SERVICES_URL, corsOptions, jwtSecret }