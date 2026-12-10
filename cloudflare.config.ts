import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "seolcoding-apps",
		compatibilityDate: "2026-04-01",
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
