/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* Re-themed to the Motech VTU brand palette. Token NAMES are kept
           unchanged (primary/ink/gold/paper) so every existing component
           across the app - landing, auth, dashboard - picks up the new
           colors automatically with zero JSX/logic changes. */
        primary: {
          // Brand secondary (#10B981) - was already used site-wide for
          // success states, credits, and confirmation UI, so it keeps
          // that role, now built from the exact brand green.
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        ink: {
          // Neutral dark slate (anchored on brand dark #0F172A) - replaces
          // the previous saturated navy blue with a much more neutral,
          // near-black dark tone.
          950: "#0F172A",
          900: "#16213A",
          800: "#1E293B",
          700: "#334155",
          600: "#475569",
        },
        paper: {
          // Brand background (#F8FAFC) and a muted slate tint for
          // secondary surfaces.
          DEFAULT: "#F8FAFC",
          dim: "#E2E8F0",
        },
        gold: {
          // Brand primary (#2563EB) - every former "gold" accent (CTA
          // buttons, focus rings, illustration highlights, chips) is now
          // built from the brand blue instead.
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        /* Motech VTU brand palette, exposed directly too (used by the
           homepage promo carousel and available for any new component). */
        brand: {
          primary: "#2563EB",
          secondary: "#10B981",
          dark: "#0F172A",
          bg: "#F8FAFC",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["\"Space Grotesk\"", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)",
        cardLg: "0 4px 16px rgba(16, 24, 40, 0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
