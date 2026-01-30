/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // WORLD-CLASS "MIDNIGHT LUXURY" PALETTE
        // Inspired by Vercel, Linear, Stripe - Premium SaaS Aesthetic

        background: {
          DEFAULT: "#FFFFFF",      // Pure white
          alt: "#FAFBFC",          // Barely-there gray
          dark: "#0F0A1E",         // Deep midnight
        },
        foreground: {
          DEFAULT: "#0F172A",      // Rich text
          muted: "#64748B",        // Muted
          light: "#94A3B8",        // Light
        },

        // Primary: Deep Indigo - Sophisticated, Premium, Trustworthy
        primary: {
          DEFAULT: "#4F46E5",      // Rich Indigo
          hover: "#4338CA",        // Deeper on hover
          light: "#6366F1",        // Lighter variant
          dark: "#3730A3",         // Darker variant
        },

        // Secondary: Electric Violet - Innovative, Luxurious, Modern
        secondary: {
          DEFAULT: "#8B5CF6",      // Vivid Violet
          hover: "#7C3AED",        // Deeper violet
          light: "#A78BFA",        // Lighter violet
          dark: "#6D28D9",         // Dark violet
        },

        // Accent: Vibrant Cyan - Fresh, Energetic, Action-Oriented
        accent: {
          DEFAULT: "#06B6D4",      // Bright Cyan
          hover: "#0891B2",        // Deeper cyan
          light: "#22D3EE",        // Lighter cyan
          orange: "#F59E0B",       // Warm accent alternative
          red: "#EF4444",          // Error state
        },

        success: "#10B981",        // Emerald
        warning: "#F59E0B",        // Amber
        error: "#EF4444",          // Red
        info: "#3B82F6",           // Blue
        muted: "#F8FAFC",          // Ultra-subtle background

        border: {
          DEFAULT: "#E2E8F0",      // Soft border
          light: "#F1F5F9",        // Lighter
          dark: "#CBD5E1",         // Darker
        },

        dark: "#0F0A1E",           // Deep midnight black

        // Gradient colors for stunning effects
        gradient: {
          from: "#4F46E5",         // Indigo
          via: "#8B5CF6",          // Violet  
          to: "#06B6D4",           // Cyan
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
}
