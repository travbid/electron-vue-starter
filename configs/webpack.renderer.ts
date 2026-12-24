import path from "path";

import webpack from "webpack";
import "webpack-dev-server";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import TerserPlugin from "terser-webpack-plugin";
import { VueLoaderPlugin } from "vue-loader";

const isProd: boolean = process.env.NODE_ENV === "production";

const config: webpack.Configuration = {
	mode: isProd ? "production" : "development",
	target: isProd ? "electron-renderer" : "web",
	devtool: "cheap-source-map",
	entry: { app: path.join(__dirname, "../src/renderer/main.ts") },
	output: {
		path: path.join(__dirname, "../dist"),
		filename: isProd ? "js/[name].[contenthash:8].js" : "js/[name].js",
		publicPath: isProd ? "./" : "/",
		clean: {
			keep: /^app\//,
		},
	},
	resolve: {
		alias: {
			// eslint-disable-next-line @typescript-eslint/naming-convention
			"@": path.join(__dirname, "../src/renderer"),
			"vue$": "vue/dist/vue.runtime.esm-bundler.js",
		},
		extensions: [".ts", ".js", ".vue", ".json"],
	},
	optimization: {
		minimize: isProd,
		minimizer: [new TerserPlugin({
			parallel: true,
		})],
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
				test: /\.js$/,
				use: "babel-loader",
				exclude: /node_modules/,
			},
			{
				test: /\.css$/,
				use: [
					isProd ? MiniCssExtractPlugin.loader : "style-loader",
					"css-loader",
				],
			},
			{
				test: /\.styl(us)?$/,
				use: [
					isProd ? MiniCssExtractPlugin.loader : "style-loader",
					"css-loader",
					"stylus-loader",
				],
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
			/* eslint-disable @typescript-eslint/naming-convention */
			__VUE_OPTIONS_API__: JSON.stringify(true),
			__VUE_PROD_DEVTOOLS__: JSON.stringify(false),
			__VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false),
			/* eslint-enable @typescript-eslint/naming-convention */
		}),
		new HtmlWebpackPlugin({
			title: "ElectronVueStarter",
			template: path.join(__dirname, "../public/index.html"),
			favicon: path.join(__dirname, "../public/favicon.ico"),
		}),
		...(isProd ? [new MiniCssExtractPlugin({
			filename: "css/[name].[contenthash:8].css",
		})] : []),
	],
	devServer: {
		port: 8080,
		hot: true,
		static: {
			directory: path.join(__dirname, "../public"),
		},
		historyApiFallback: true,
	},
};

export default config;
