import path from "path";

import webpack from "webpack";
import type { Configuration as DevServerConfiguration } from "webpack-dev-server";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { VueLoaderPlugin } from "vue-loader";

import { createCommonConfig, type WebpackArgv } from "./webpack.common.mts";

export default (
	_env: unknown,
	argv: WebpackArgv,
): webpack.Configuration & { devServer?: DevServerConfiguration } => {
	const isProd = argv.mode === "production";
	const commonConfig = createCommonConfig(isProd);
	const styleLoader = isProd ? MiniCssExtractPlugin.loader : "style-loader";

	return {
		...commonConfig,
		target: isProd ? "electron-renderer" : "web",
		entry: { app: path.join(import.meta.dirname, "../src/renderer/main.ts") },
		output: {
			path: path.join(import.meta.dirname, "../dist"),
			filename: isProd ? "js/[name].[contenthash:8].js" : "js/[name].js",
			publicPath: isProd ? "./" : "/",
			clean: {
				keep: /^app\//,
			},
		},
		resolve: {
			alias: {
				"@": path.join(import.meta.dirname, "../src/renderer"),
				"vue$": "vue/dist/vue.runtime.esm-bundler.js",
			},
			extensions: [".ts", ".js", ".vue", ".json"],
		},
		optimization: {
			...commonConfig.optimization,
			splitChunks: false,
		},
		module: {
			rules: [
				{
					test: /\.vue$/,
					use: "vue-loader",
				},
				{
					test: /\.ts$/,
					loader: "ts-loader",
					options: {
						appendTsSuffixTo: [/\.vue$/],
					},
					exclude: /node_modules/,
				},
				{
					test: /\.css$/,
					use: [styleLoader, "css-loader"],
				},
				{
					test: /\.styl(us)?$/,
					use: [styleLoader, "css-loader", "stylus-loader"],
				},
				{
					test: /\.(png|jpe?g|gif|svg|ico|webp)$/,
					type: "asset/resource",
					generator: {
						filename: "img/[name].[contenthash:8][ext]",
					},
				},
			],
		},
		plugins: [
			new VueLoaderPlugin(),
			new webpack.DefinePlugin({
				__VUE_OPTIONS_API__: JSON.stringify(true),
				__VUE_PROD_DEVTOOLS__: JSON.stringify(false),
				__VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false),
			}),
			new HtmlWebpackPlugin({
				title: "ElectronVueStarter",
				template: path.join(import.meta.dirname, "../public/index.html"),
				favicon: path.join(import.meta.dirname, "../public/favicon.ico"),
			}),
			...(isProd ? [new MiniCssExtractPlugin({
				filename: "css/[name].[contenthash:8].css",
			})] : []),
		],
		devServer: {
			port: 8080,
			hot: true,
			static: {
				directory: path.join(import.meta.dirname, "../public"),
			},
			historyApiFallback: true,
		},
	};
};
