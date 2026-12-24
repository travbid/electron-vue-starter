import path from "path";
import { _electron as electron, expect, test } from "@playwright/test";

test("renders home page and computes sum via native addon on About page", async () => {
	const args = [path.join(__dirname, "../../dist/app/main.js")];
	if (process.env.CI) {
		args.push("--no-sandbox");
	}

	const electronApp = await electron.launch({ args });
	try {
		const window = await electronApp.firstWindow();
		await expect(window.locator("h1")).toHaveText("Welcome to Your Vue.js App");

		await window.getByRole("link", { name: "About" }).click();
		await expect(window.locator("h1")).toHaveText("This is an about page");

		const inputs = window.locator(".about input");
		await inputs.nth(1).fill("3");
		await inputs.nth(0).fill("4");
		await expect(window.locator(".about span")).toHaveText("7");
	} finally {
		await electronApp.close();
	}
});
