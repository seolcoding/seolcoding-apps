import { defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "seolcoding-apps",
		compatibilityDate: "2026-04-01",
		workersDev: true,
		assets: {
			notFoundHandling: "404-page",
		},
		triggers: [
			triggers.fetch({
				pattern: "apps.seolcoding.com/*",
				zone: "seolcoding.com",
			}),
		],
	},
});
