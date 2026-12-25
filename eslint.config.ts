import { defineConfig, globalIgnores } from "eslint/config";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";

export default defineConfig([
	globalIgnores([
		"dist/**",
		"src/dist/**",
		"release/**",
		"playwright-report/**",
		"test-results/**",
		"src/main/native/bin/**",
		"src/main/native/build/**",
	]),
	eslint.configs.recommended,
	...tseslint.configs.recommended,
	...pluginVue.configs["flat/essential"],
	{
		languageOptions: {
			ecmaVersion: 2020,
			globals: {
				__dirname: true,
				console: true,
				module: true,
				process: true,
				require: true,
			},
		},
		rules: {
			"@typescript-eslint/ban-ts-comment": ["off"],
			"@typescript-eslint/naming-convention": [
				"warn",
				{
					selector: "default",
					format: ["camelCase"],
					leadingUnderscore: "allow",
					trailingUnderscore: "allow",
				},
				{
					selector: "import",
					format: ["camelCase", "PascalCase"],
				},
				{
					selector: "variable",
					format: ["camelCase", "UPPER_CASE"],
					leadingUnderscore: "allow",
					trailingUnderscore: "allow",
				},
				{
					selector: "typeLike",
					format: ["PascalCase"],
				},
				{
					selector: "objectLiteralProperty",
					modifiers: ["requiresQuotes"],
					format: null,
				},
			],
			"@typescript-eslint/no-explicit-any": ["off"],
			"@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
			"array-bracket-spacing": ["warn", "never"],
			"block-spacing": ["warn", "always"],
			"brace-style": ["warn", "1tbs", { "allowSingleLine": true }],
			"camelcase": ["warn"],
			"comma-dangle": ["warn", "always-multiline"],
			"comma-spacing": ["warn", { "before": false, "after": true }],
			curly: ["warn", "all"],
			"eol-last": ["warn", "always"],
			eqeqeq: ["warn", "always", { null: "ignore" }],
			"func-call-spacing": ["warn", "never"],
			indent: ["warn", "tab"],
			"keyword-spacing": ["warn"],
			"linebreak-style": ["warn", "unix"],
			"max-len": ["warn", 100],
			"no-eval": ["warn"],
			"no-debugger": ["warn"],
			"no-trailing-spaces": ["warn"],
			"object-curly-spacing": ["warn", "always"],
			"prefer-const": ["warn"],
			quotes: ["warn", "double"],
			semi: ["warn", "always"],
			"space-before-blocks": ["warn", "always"],
			"space-before-function-paren": ["warn", "never"],
		},
	},
	{
		files: ["**/*.vue"],
		languageOptions: {
			parserOptions: {
				parser: tseslint.parser,
			},
		},
		rules: {
			"max-len": "off",
			"vue/max-len": ["warn", {
				code: 100,
				template: Number.MAX_SAFE_INTEGER,
			}],
		},
	},
	{
		files: ["src/renderer/views/**/*.vue"],
		rules: {
			"vue/multi-word-component-names": "off",
		},
	},
	{
		files: ["*.config.ts", "configs/**/*.{js,ts,mts}"],
		rules: {
			"@typescript-eslint/naming-convention": "off",
		},
	},
	{
		files: ["configs/**/*.js"],
		rules: {
			"@typescript-eslint/no-require-imports": "off",
		},
	},
]);
