import webpack from "webpack";
import TerserPlugin from "terser-webpack-plugin";

export const isProd: boolean = process.env.NODE_ENV === "production";

export const commonConfig: Partial<webpack.Configuration> = {
	mode: isProd ? "production" : "development",
	devtool: "cheap-source-map",
	optimization: {
		minimize: isProd,
		minimizer: [new TerserPlugin({
			parallel: true,
		})],
	},
};

export const babelRule: webpack.RuleSetRule = {
	test: /\.js$/,
	use: "babel-loader",
	exclude: /node_modules/,
};
