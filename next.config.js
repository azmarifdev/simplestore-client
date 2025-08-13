/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
        // Fix for __webpack_modules__[moduleId] is not a function error
        if (!isServer) {
            config.resolve.fallback = {
                ...config.resolve.fallback,
                fs: false,
                net: false,
                tls: false,
            };
        }

        // Optimize webpack module resolution
        config.optimization = {
            ...config.optimization,
            moduleIds: 'deterministic',
        };

        // Fix for potential module resolution issues
        config.resolve.alias = {
            ...config.resolve.alias,
            '@': './src',
            '@/components': './src/app/components',
            '@/config': './src/config',
            '@/context': './src/app/context',
        };

        return config;
    },

    // Image optimization
    images: {
        domains: ['images.unsplash.com', 'via.placeholder.com'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'via.placeholder.com',
            },
        ],
    },
};

module.exports = nextConfig;
