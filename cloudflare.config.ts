import { bindings, defineConfig, exports, triggers } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "my-portfolio-site",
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
				name: "my-portfolio-site",
			}),
			MEDIA: bindings.r2({
				name: "my-portfolio-media",
			}),
			EMDASH_ROOMS: bindings.durableObject({
				/**
				 * cf migrate: `EMDASH_ROOMS` binds to `EmDashRoom`, which this Worker exports. Use `exports.EmDashRoom` from `cloudflare:workers` (or `ctx.exports.EmDashRoom`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `EMDASH_ROOMS` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "my-portfolio-site",
				exportName: "EmDashRoom",
			}),
			LOADER: bindings.workerLoader(),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
