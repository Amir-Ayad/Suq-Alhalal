/* eslint-disable @typescript-eslint/no-require-imports -- Tailwind presets are CommonJS modules. */
import type { Config } from "tailwindcss"
import plugin from "tailwindcss/plugin"

export default {
  content: ["./src/components/native-ui/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset"), require("@workspace/ui/tailwind")],
  theme: {
    extend: {
      // App-only token. Shared semantic colors come from the UI package.
      colors: {
        success: "#16a34a",
      },
    },
  },
  // Each weight utility includes the family so `font-bold` is sufficient.
  plugins: [
    // Example for app-specific component classes. Prefer utilities by default.
    plugin(({ addComponents }) => {
      addComponents({
        ".example-card": {
          "@apply": "rounded-lg bg-card p-4",
        },
      })
    }),
  ],
} satisfies Config
