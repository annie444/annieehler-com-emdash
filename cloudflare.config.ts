import { bindings, defineConfig, exports, triggers } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig(({ mode, isPreview }) => {
	const isStaging = isPreview || mode !== "production";
	return {
		worker: {
			name: "annieehler-portfolio",
			domains: isStaging ? [] : ["annieehler.com"],
			compatibilityDate: "2026-02-24",
			compatibilityFlags: ["nodejs_compat"],
			entrypoint: "./src/worker.ts",
			triggers: [
				triggers.scheduled({
					schedule: "* * * * *",
				}),
			],
			env: {
				DB: bindings.d1({
					name: "annieehler-portfolio",
				}),
				MEDIA: bindings.r2({
					name: "annieehler-portfolio",
				}),
				EMDASH_ROOMS: bindings.durableObject({
					/**
					 * cf migrate: `EMDASH_ROOMS` binds to `EmDashRoom`, which this Worker exports. Use `exports.EmDashRoom` from `cloudflare:workers` (or `ctx.exports.EmDashRoom`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `EMDASH_ROOMS` from `worker.env`.
					 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
					 */
					worker: "annieehler-portfolio",
					exportName: "EmDashRoom",
				}),
				// Passkeys are tied to this address. Unset locally, so EmDash uses
				// whichever localhost port the dev server is on.
				...(isStaging
					? {}
					: { EMDASH_SITE_URL: bindings.text("https://annieehler.com") }),
			},
			exports: {
				EmDashRoom: exports.durableObject({
					storage: "sqlite",
				}),
			},
			observability: {
				enabled: true,
				headSamplingRate: 1,
				redactQueryString: false,
				logs: {
					enabled: true,
					headSamplingRate: 1,
					invocationLogs: true,
					persist: true,
				},
				traces: {
					enabled: true,
					headSamplingRate: 1,
					persist: true,
				},
				issues: {
					enabled: true,
				},
			},
		},
	};
});
