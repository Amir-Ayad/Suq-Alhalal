/* eslint-disable @typescript-eslint/no-require-imports -- Tailwind presets are CommonJS modules. */
import type { Config } from "tailwindcss"
import plugin from "tailwindcss/plugin"

const nativeSansFontFamily = "IBM Plex Sans Arabic"
const isWeb =
  process.env.NATIVEWIND_OS === undefined ||
  process.env.NATIVEWIND_OS === "web"
const selectFontFamily = (webFontFamily: string) =>
  isWeb ? webFontFamily : nativeSansFontFamily
const sansFontFamilies = {
  light: selectFontFamily("sans-light"),
  normal: selectFontFamily("sans-regular"),
  medium: selectFontFamily("sans-medium"),
  semibold: selectFontFamily("sans-semibold"),
  bold: selectFontFamily("sans-bold"),
}

export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./features/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/components/native-ui/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [
    require("nativewind/preset"),
    require("@workspace/ui/tailwind"),
  ],
  theme: {
    extend: {
      // App-only token. Shared semantic colors come from the UI package.
      colors: {
        success: "#16a34a",
      },
      fontFamily: {
        sans: [sansFontFamilies.normal],
      },
    },
  },
  // Each weight utility includes the family so `font-bold` is sufficient.
  corePlugins: {
    fontWeight: false,
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        ".font-light": {
          fontFamily: sansFontFamilies.light,
          fontWeight: "300",
        },
        ".font-normal": {
          fontFamily: sansFontFamilies.normal,
          fontWeight: "400",
        },
        ".font-medium": {
          fontFamily: sansFontFamilies.medium,
          fontWeight: "500",
        },
        ".font-semibold": {
          fontFamily: sansFontFamilies.semibold,
          fontWeight: "600",
        },
        ".font-bold": {
          fontFamily: sansFontFamilies.bold,
          fontWeight: "700",
        },
      })
    }),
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
