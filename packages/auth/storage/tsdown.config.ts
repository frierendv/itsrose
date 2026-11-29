import { config } from "@itsrose/standard/tsdown";
import { defineConfig } from "tsdown";

/**
 * The application service and the Postgres adapter are grouped under
 * `src/application/` and `src/adapter/`, but their public subpaths are the
 * short `@itsrose/auth-storage/assets` and `@itsrose/auth-storage/registry`.
 *
 * Naming the entries is what makes those subpaths: tsdown derives each export
 * from the chunk's own name and source, so it writes `./dist/assets.mjs` in a
 * production build and `./src/application/assets.ts` in a development one
 * under the preset's `devExports`. Writing them by hand meant re-deriving that
 * choice from `customExports`' `isPublish`, which is not the same condition —
 * and a `./src` subpath that survived a production build is what broke the API
 * image.
 */
export default defineConfig({
	...config,
	failOnWarn: false,
	format: ["esm"],
	exports: {
		...(typeof config.exports === "object" ? config.exports : {}),
		// `./plugin` is a second name for `./plugin-server`, and the auth
		// composition root imports it by that name. It only mirrors the value
		// tsdown generated for `./plugin-server`, so it follows `devExports`
		// into `./src` or `./dist` along with it.
		customExports: (exports) => ({
			...exports,
			"./plugin": exports["./plugin-server"],
		}),
	},
	entry: [
		"src/index.ts",
		{ assets: "./src/application/assets.ts" },
		{ registry: "./src/adapter/postgres.ts" },
		"src/client.ts",
		"src/env.ts",
		"src/config.ts",
		"src/keys.ts",
		"src/operations.ts",
		"src/plugin-server.ts",
		"src/schema/index.ts",
		"src/types.ts",
	],
});
