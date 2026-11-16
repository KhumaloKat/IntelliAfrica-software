import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  serverExternalPackages: ["@prisma/client", "bcryptjs", "@emailjs/nodejs"],
  async redirects() {
    return [
      { source: "/services", destination: "/consulting", permanent: false },
      { source: "/projects", destination: "/about", permanent: false },
      { source: "/sectors", destination: "/industries", permanent: false },
      { source: "/tenders", destination: "/contact", permanent: false },
      { source: "/meetings", destination: "/schedule", permanent: false },
      { source: "/meetings/:slug", destination: "/schedule", permanent: false },
      { source: "/platforms", destination: "/training", permanent: false },
      { source: "/platforms/:slug", destination: "/training", permanent: false },
      { source: "/team", destination: "/about", permanent: false },
      { source: "/careers", destination: "/contact", permanent: false },
      { source: "/courses", destination: "/training", permanent: false },
      { source: "/learning-paths", destination: "/training", permanent: false },
    ];
  },
};

export default nextConfig;
