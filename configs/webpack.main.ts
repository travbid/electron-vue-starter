import path from "path";

import webpack from "webpack";
import TerserPlugin from "terser-webpack-plugin";

console.log("NODE_ENV:", process.env.NODE_ENV);
const isProd: boolean = process.env.NODE_ENV === "production";

const sharedConfig: Partial<webpack.Configuration> = {
	mode: isProd ? "production" : "development",
	devtool: "cheap-source-map",
	node: false,
	resolve: {
		extensions: [".js", ".json", ".node", ".ts"],
	},
	optimization: {
		minimize: isProd,
		minimizer: [new TerserPlugin({
			parallel: true,
		})],
	},
	module: {
		rules: [
			{
				test: /\.ts$/,
				use: "ts-loader",
				include: [path.resolve(__dirname, "../src/main")],
				exclude: /node_modules/,
			},
			{
				test: /\.js$/,
				use: "babel-loader",
				include: [path.resolve(__dirname, "../src/main")],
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
		...sharedConfig,
		target: "electron-main",
		entry: { main: path.join(__dirname, "../src/main/main.ts") },
		output: {
			path: path.join(__dirname, "../dist/app"),
			libraryTarget: "commonjs2",
			filename: "main.js",
		},
	},
	{
		...sharedConfig,
		target: "electron-preload",
		entry: { preload: path.join(__dirname, "../src/main/preload.ts") },
		output: {
			path: path.join(__dirname, "../dist/app"),
			libraryTarget: "commonjs2",
			filename: "preload.js",
		},
	},
];

export default configs;
