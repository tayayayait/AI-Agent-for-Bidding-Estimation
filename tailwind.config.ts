import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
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
      screens: {
        'md': '1024px',
        'lg': '1280px',
        'xl': '1440px',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        /* Semantic colors mapped to index.css tokens */
        "color-bg": "var(--color-bg)",
        "color-surface": "var(--color-surface)",
        "color-surface-2": "var(--color-surface-2)",
        "color-text": "var(--color-text)",
        "color-text-muted": "var(--color-text-muted)",
        "color-border": "var(--color-border)",
        "color-border-strong": "var(--color-border-strong)",
        "color-primary-50": "var(--color-primary-50)",
        "color-primary-600": "var(--color-primary-600)",
        "color-primary-700": "var(--color-primary-700)",
        "color-primary-800": "var(--color-primary-800)",
        "color-primary-900": "var(--color-primary-900)",
        "color-success-50": "var(--color-success-50)",
        "color-success-600": "var(--color-success-600)",
        "color-warning-50": "var(--color-warning-50)",
        "color-warning-600": "var(--color-warning-600)",
        "color-danger-50": "var(--color-danger-50)",
        "color-danger-600": "var(--color-danger-600)",
        "color-overlay": "var(--color-overlay)",
        "color-focus-ring": "var(--color-focus-ring)",
        /* ShadCN Colors */
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          50: "var(--color-primary-50)",
          100: "#dbeafe", // blue-100
          200: "#bfdbfe", // blue-200
          300: "#93c5fd", // blue-300
          400: "#60a5fa", // blue-400
          500: "#3b82f6", // blue-500
          600: "var(--color-primary-600)",
          700: "var(--color-primary-700)",
          800: "var(--color-primary-800)",
          900: "var(--color-primary-900)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        danger: {
          50: "var(--color-danger-50)",
          600: "var(--color-danger-600)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
          50: "var(--color-success-50)",
          600: "var(--color-success-600)",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
          50: "var(--color-warning-50)",
          600: "var(--color-warning-600)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        pill: "var(--radius-pill)",
        lg: "var(--radius-lg)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      lineHeight: {
        16: "var(--lh-16)",
        18: "var(--lh-18)",
        20: "var(--lh-20)",
        24: "var(--lh-24)",
        28: "var(--lh-28)",
      },
      fontSize: {
        12: "var(--fs-12)",
        13: "var(--fs-13)",
        14: "var(--fs-14)",
        16: "var(--fs-16)",
        20: "var(--fs-20)",
      },
      fontWeight: {
        400: "var(--fw-400)",
        600: "var(--fw-600)",
        700: "var(--fw-700)",
      },
      spacing: {
        1: "var(--space-1)",
        2: "var(--space-2)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        5: "var(--space-5)",
        6: "var(--space-6)",
        8: "var(--space-8)",
        10: "var(--space-10)",
      },
      boxShadow: {
        1: "var(--shadow-1)",
        2: "var(--shadow-2)",
        3: "var(--shadow-3)",
        focus: "var(--shadow-focus)",
      },
      transitionDuration: {
        1: "var(--dur-1)",
        2: "var(--dur-2)",
        3: "var(--dur-3)",
        4: "var(--dur-4)",
      },
      transitionTimingFunction: {
        standard: "var(--ease-standard)",
      },
      zIndex: {
        base: "var(--z-base)",
        sticky: "var(--z-sticky)",
        dropdown: "var(--z-dropdown)",
        overlay: "var(--z-overlay)",
        drawer: "var(--z-drawer)",
        modal: "var(--z-modal)",
        toast: "var(--z-toast)",
        tooltip: "var(--z-tooltip)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
