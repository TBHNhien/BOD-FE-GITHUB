import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const featuresDir = path.join(__dirname, "src", "features");

const featureNames = fs.existsSync(featuresDir)
  ? fs
      .readdirSync(featuresDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  : [];

const crossBoundaryRelativePatterns = [
  "../../../*",
  "../../../**",
  "../shared/*",
  "../shared/**",
  "../../shared/*",
  "../../shared/**",
  "../features/*",
  "../features/**",
  "../../features/*",
  "../../features/**",
  "../app/*",
  "../app/**",
  "../../app/*",
  "../../app/**",
];

const featureIsolationConfigs = featureNames.map((currentFeature) => {
  const otherFeatures = featureNames.filter((name) => name !== currentFeature);
  return {
    files: [`src/features/${currentFeature}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "ky",
              message: "Không import ky trực tiếp trong feature. Hãy gọi qua @/shared/api/handle-api.",
            },
          ],
          patterns: [
            {
              group: ["@/app", "@/app/**"],
              message: "Tầng features không được phép import ngược lên tầng @/app.",
            },
            {
              group: ["@/shared/ui", "@/shared/ui/**"],
              message:
                "Trong feature, hãy dùng common wrapper từ @/shared/components thay vì import primitive trần từ @/shared/ui.",
            },
            ...crossBoundaryRelativePatterns.map((pattern) => ({
              group: [pattern],
              message:
                "Không dùng relative import quá 2 cấp (../../) hoặc leo qua ranh giới tầng; hãy dùng alias @/.",
            })),
            ...otherFeatures.map((other) => ({
              group: [`@/features/${other}/*`, `@/features/${other}/**`],
              message: `Không deep-import ruột của feature "${other}". Hãy import qua public API "@/features/${other}".`,
            })),
          ],
        },
      ],
    },
  };
});

const appLayerDeepImportPatterns = featureNames.map((feature) => ({
  group: [`@/features/${feature}/*`, `@/features/${feature}/**`],
  message: `Tầng app chỉ được import feature "${feature}" qua public API "@/features/${feature}".`,
}));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/ban-ts-comment": "error",
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-alert": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSAnyKeyword",
          message: "Cấm dùng `any`. Hãy khai báo interface/type cụ thể hoặc adapter type.",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          patterns: crossBoundaryRelativePatterns.map((pattern) => ({
            group: [pattern],
            message:
              "Không dùng relative import quá 2 cấp (../../) hoặc leo qua ranh giới tầng; hãy dùng alias @/.",
          })),
        },
      ],
    },
  },
  {
    files: ["src/shared/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features", "@/features/**", "@/app", "@/app/**"],
              message: "Tầng leaf `src/shared` tuyệt đối không được import @/features hoặc @/app.",
            },
            ...crossBoundaryRelativePatterns.map((pattern) => ({
              group: [pattern],
              message: "Không dùng relative import quá 2 cấp (../../); hãy dùng alias @/shared/...",
            })),
          ],
        },
      ],
    },
  },
  {
    files: ["src/app/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...appLayerDeepImportPatterns,
            ...crossBoundaryRelativePatterns.map((pattern) => ({
              group: [pattern],
              message: "Không dùng relative import quá 2 cấp (../../); hãy dùng alias @/.",
            })),
          ],
        },
      ],
    },
  },
  ...featureIsolationConfigs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".agent/**",
    ".cursor/**",
    ".github/**",
    ".impeccable/**",
  ]),
]);

export default eslintConfig;
