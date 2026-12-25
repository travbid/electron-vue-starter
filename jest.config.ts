import type { Config } from "jest";

const config: Config = {
	testEnvironment: "jsdom",
	testEnvironmentOptions: {
		customExportConditions: ["node", "node-addons"],
	},
	testMatch: ["<rootDir>/tests/unit/**/*.spec.[jt]s"],
	moduleFileExtensions: ["vue", "ts", "tsx", "js", "jsx", "json"],
	moduleNameMapper: {
		"^@/(.*)$": "<rootDir>/src/renderer/$1",
	},
	transform: {
		"^.+\\.vue$": "<rootDir>/configs/jest-vue-transformer.js",
		"^.+\\.tsx?$": ["ts-jest", { tsconfig: { esModuleInterop: true } }],
	},
};

export default config;
