import type webpack from "webpack";

export interface WebpackArgv {
	mode?: webpack.Configuration["mode"];
}

export function createCommonConfig(isProd: boolean): Partial<webpack.Configuration> {
	return {
		mode: isProd ? "production" : "development",
		devtool: "cheap-source-map",
		optimization: {
			minimize: isProd,
		},
	};
}
