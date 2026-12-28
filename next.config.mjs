/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
  },
  // Old resume URL may live in past applications; keep it pointing at the current file.
  async redirects() {
    return [
      { source: '/Daryl_Guerzon_Resume.pdf', destination: '/Daryl_Guerzon_Full_Stack_Engineer_Resume.pdf', permanent: false },
    ]
  },
}

export default nextConfig
