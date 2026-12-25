import path from "path";

import type webpack from "webpack";

import { createCommonConfig, type WebpackArgv } from "./webpack.common.mts";

export default (_env: unknown, argv: WebpackArgv): webpack.Configuration[] => {
	const isProd = argv.mode === "production";
	const mainShared: Partial<webpack.Configuration> = {
		...createCommonConfig(isProd),
		node: false,
		resolve: {
			extensions: [".ts", ".js", ".json", ".node"],
		},
		module: {
			rules: [
				{
					test: /\.ts$/,
					use: "ts-loader",
					exclude: /node_modules/,
				},
				{
					test: /\.node$/,
					use: "node-loader",
				},
			],
		},
	};

	return [
		{
			...mainShared,
			target: "electron-main",
			entry: { main: path.join(import.meta.dirname, "../src/main/main.ts") },
			output: {
				path: path.join(import.meta.dirname, "../dist/app"),
				libraryTarget: "commonjs2",
				filename: "main.js",
			},
		},
		{
			...mainShared,
			target: "electron-preload",
			entry: { preload: path.join(import.meta.dirname, "../src/main/preload.ts") },
			output: {
				path: path.join(import.meta.dirname, "../dist/app"),
				libraryTarget: "commonjs2",
				filename: "preload.js",
			},
		},
	];
};
