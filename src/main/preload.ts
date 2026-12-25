// https://github.com/electron/electron/issues/9920#issuecomment-575839738

import { contextBridge, ipcRenderer } from "electron";

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld(
	"api", {
		// send: (channel: string, data: unknown) => {
		// 	// whitelist channels
		// 	const validChannels = ["adder"];
		// 	if (validChannels.includes(channel)) {
		// 		ipcRenderer.send(channel, data);
		// 	}
		// },
		invoke: (channel: string, ...data: unknown[]) => {
			// whitelist channels
			const validChannels = ["adder"];
			if (validChannels.includes(channel)) {
				return ipcRenderer.invoke(channel, ...data);
			}
		},
		// receive: (channel: string, func: (...args: unknown[]) => void) => {
		// 	const validChannels = ["fromMain"];
		// 	if (validChannels.includes(channel)) {
		// 		// Deliberately strip event as it includes `sender`
		// 		ipcRenderer.on(channel, (_event, ...args) => func(...args));
		// 	}
		// }
	},
);
