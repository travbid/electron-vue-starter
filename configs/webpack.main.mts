import path from "path";

import webpack from "webpack";

import { commonConfig } from "./webpack.common.mts";

const mainShared: Partial<webpack.Configuration> = {
	...commonConfig,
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

const configs: webpack.Configuration[] = [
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

export default configs;
