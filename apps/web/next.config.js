/** @type {import('next').NextConfig} */
const nextConfig = {
    rewrites: () => [
        {
            source: '/trpc/:path*',
            destination: `${process.env.TRPC_URL}/:path*` // Proxy to Backend
        }
    ]
};

export default nextConfig;
