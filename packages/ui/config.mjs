import StyleDictionary from "style-dictionary";

const colorPathPrefix = "themes.light.color.";
const radiusNames = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];
const spacingNames = ["card", "card-sm", "chart"];

function tokenValue(token) {
  return token.original.cssValue ?? token.value;
}

function findToken(tokens, path) {
  const token = tokens.find((candidate) => candidate.path.join(".") === path);

  if (!token) {
    throw new Error(`Missing required design token: ${path}`);
  }

  return token;
}

function rgbChannels(value) {
  const hex = value.replace("#", "");
  const normalized =
    hex.length === 3 || hex.length === 4
      ? [...hex].map((character) => character.repeat(2)).join("")
      : hex;

  return [0, 2, 4]
    .map((offset) => Number.parseInt(normalized.slice(offset, offset + 2), 16))
    .join(" ");
}

function colorAlpha(value) {
  const hex = value.replace("#", "");
  const normalized =
    hex.length === 3 || hex.length === 4
      ? [...hex].map((character) => character.repeat(2)).join("")
      : hex;

  return normalized.length === 8
    ? Number((Number.parseInt(normalized.slice(6, 8), 16) / 255).toFixed(4))
    : 1;
}

function colorDeclarations(tokens, paths) {
  return paths
    .map((path) => {
      const token = findToken(tokens, path);
      const name = token.path.at(-1);
      return `  --${name}: ${token.value};\n  --${name}-rgb: ${rgbChannels(token.original.value)};\n  --${name}-alpha: ${colorAlpha(token.original.value)};`;
    })
    .join("\n");
}

function colorNames(tokens) {
  return tokens
    .filter((token) => token.path.join(".").startsWith(colorPathPrefix))
    .map((token) => token.path.at(-1));
}

function spacingDeclarations(tokens) {
  return spacingNames
    .map((name) => {
      const token = findToken(tokens, `spacing.${name}`);
      return `  --spacing-${name}: ${tokenValue(token)};`;
    })
    .join("\n");
}

function spacingThemeDeclarations(tokens) {
  return spacingNames
    .map((name) => {
      const token = findToken(tokens, `spacing.${name}`);
      return `  --spacing-${name}: ${tokenValue(token)};`;
    })
    .join("\n");
}

function presetVariables(tokens, theme) {
  const variables = colorNames(tokens).flatMap((name) => {
    const token = findToken(tokens, `themes.${theme}.color.${name}`);
    return [
      [`--${name}`, token.original.value],
      [`--${name}-rgb`, rgbChannels(token.original.value)],
      [`--${name}-alpha`, String(colorAlpha(token.original.value))],
    ];
  });

  if (theme === "light") {
    variables.push(["--radius", tokenValue(findToken(tokens, "radius.base"))]);
  }

  return variables
    .map(
      ([name, value]) => `  ${JSON.stringify(name)}: ${JSON.stringify(value)},`,
    )
    .join("\n");
}

StyleDictionary.registerFormat({
  name: "css/shadcn-theme",
  format: ({ dictionary }) => {
    const tokens = dictionary.allTokens;
    const names = colorNames(tokens);
    const lightColorPaths = names.map((name) => `themes.light.color.${name}`);
    const darkColorPaths = names.map((name) => `themes.dark.color.${name}`);
    const radius = findToken(tokens, "radius.base");
    const themeColors = names
      .map((name) => `  --color-${name}: var(--${name});`)
      .join("\n");
    const themeRadii = radiusNames
      .map((name) => {
        const token = findToken(tokens, `radius.${name}`);
        return `  --radius-${name}: ${tokenValue(token).replace("0.45rem", "var(--radius)")};`;
      })
      .join("\n");

    return `/**
 * Do not edit directly. Generated from src/tokens/tokens.json.
 */

:root {
${colorDeclarations(tokens, lightColorPaths)}
${spacingDeclarations(tokens)}
  --radius: ${tokenValue(radius)};
}

.dark {
${colorDeclarations(tokens, darkColorPaths)}
}

/* NativeWind 4 recognizes dark root variables through this selector. */
.dark:root {
${colorDeclarations(tokens, darkColorPaths)}
}

@theme inline {
${themeColors}
${spacingThemeDeclarations(tokens)}
${themeRadii}
}
`;
  },
});

StyleDictionary.registerFormat({
  name: "javascript/nativewind-preset",
  format: ({ dictionary }) => {
    const tokens = dictionary.allTokens;
    const colors = colorNames(tokens)
      .map(
        (name) =>
          `        ${JSON.stringify(name)}: withOpacity(${JSON.stringify(name)}),`,
      )
      .join("\n");
    const radii = radiusNames
      .map((name) => {
        const token = findToken(tokens, `radius.${name}`);
        const value = tokenValue(token).replace("0.45rem", "var(--radius)");
        return `        ${JSON.stringify(name)}: ${JSON.stringify(value)},`;
      })
      .join("\n");
    const lightVariables = presetVariables(tokens, "light");
    const darkVariables = presetVariables(tokens, "dark");

    return `/**
 * Do not edit directly. Generated from src/tokens/tokens.json.
 */

const withOpacity = (name) => ({ opacityValue }) =>
  \`rgb(var(--\${name}-rgb) / calc(var(--\${name}-alpha) * \${opacityValue ?? 1}))\`;

const lightVariables = {
${lightVariables}
};

const darkVariables = {
${darkVariables}
};

module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
${colors}
      },
      borderRadius: {
${radii}
      },
    },
  },
  plugins: [
    ({ addBase }) =>
      addBase({
        ":root": lightVariables,
        ".dark": darkVariables,
        ".dark:root": darkVariables,
      }),
  ],
};
`;
  },
});

export default {
  source: ["src/tokens/**/*.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "src/tokens/dist",
      files: [
        {
          destination: "tokens.css",
          format: "css/shadcn-theme",
        },
      ],
    },
    typescript: {
      transformGroup: "js",
      buildPath: "src/tokens/dist",
      files: [
        {
          destination: "tokens.ts",
          format: "javascript/es6",
        },
      ],
    },
    nativewind: {
      transforms: ["name/kebab"],
      buildPath: "src/tokens/dist",
      files: [
        {
          destination: "tailwind.preset.cjs",
          format: "javascript/nativewind-preset",
        },
      ],
    },
  },
};
