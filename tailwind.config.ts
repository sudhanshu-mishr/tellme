import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  // Removed darkMode as the app will now be strictly light-themed
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // New light theme color palette
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))", // Light gray background for the app
        foreground: "hsl(var(--foreground))", // Dark text color
        card: {
          DEFAULT: "hsl(var(--card))", // White background for cards
          foreground: "hsl(var(--card-foreground))", // Dark text on cards
        },
        primary: {
          DEFAULT: "hsl(var(--primary))", // Accent orange/red
          foreground: "hsl(var(--primary-foreground))", // White text on primary
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))", // Light gray for secondary elements
          foreground: "hsl(var(--secondary-foreground))", // Dark text on secondary
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))", // Muted red for downvote/destructive
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: { // Added for upvote
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        // Removed sidebar colors as they are not part of the new design
      },
      borderRadius: {
        lg: "1.5rem", // Larger rounded corners for main elements
        md: "1rem",   // Medium rounded corners for cards
        sm: "0.75rem", // Smaller rounded corners for buttons/inputs
        xl: "2rem",   // Extra large for app container
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "vote-glow": { // Adjusted for light theme
          "0%, 100%": { boxShadow: "0 0 0px rgba(255, 69, 0, 0)", borderColor: "hsl(var(--border))" },
          "50%": { boxShadow: "0 0 15px rgba(255, 69, 0, 0.4)", borderColor: "hsl(var(--primary))" },
        },
        "pulse-glow": { // Adjusted for light theme
          "0%, 100%": { boxShadow: "0 0 10px rgba(255, 69, 0, 0.5), 0 0 20px rgba(255, 69, 0, 0.3)" },
          "50%": { boxShadow: "0 0 15px rgba(255, 69, 0, 0.8), 0 0 30px rgba(255, 69, 0, 0.5)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "vote-glow": "vote-glow 0.5s ease-out",
        "pulse-glow": "pulse-glow 1.5s infinite alternate",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;