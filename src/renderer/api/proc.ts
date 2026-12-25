import type { ElectronApi } from "../../main/preload";

declare global {
	interface Window {
		api?: ElectronApi;
	}
}

class Proc {
	api = window.api;

	call = (...args: unknown[]): Promise<number | null> => {
		if (this.api != null) {
			return this.api.invoke("adder", ...args);
		} else {
			return Promise.resolve(null);
		}
	};
}

const procInstance = new Proc();

export default procInstance;
