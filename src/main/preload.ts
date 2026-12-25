// https://github.com/electron/electron/issues/9920#issuecomment-575839738

import { contextBridge, ipcRenderer } from "electron";

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
const validChannels = ["adder"] as const;
type ValidChannel = typeof validChannels[number];

const api = {
	// send: (channel: ValidChannel, data: unknown) => {
	// 	if (validChannels.includes(channel)) {
	// 		ipcRenderer.send(channel, data);
	// 	}
	// },
	invoke: (channel: ValidChannel, ...data: unknown[]): Promise<any> => {
		if (!validChannels.includes(channel)) {
			throw new Error(`Disallowed IPC channel: ${channel}`);
		}
		return ipcRenderer.invoke(channel, ...data);
	},
	// receive: (channel: ValidChannel, func: (...args: unknown[]) => void) => {
	// 	if (validChannels.includes(channel)) {
	// 		// Deliberately strip event as it includes `sender`
	// 		ipcRenderer.on(channel, (_event, ...args) => func(...args));
	// 	}
	// },
};

export type ElectronApi = typeof api;

contextBridge.exposeInMainWorld("api", api);
