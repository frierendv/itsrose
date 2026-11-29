import { config } from "@itsrose/standard/tsdown";
import { defineConfig } from "tsdown";

export default defineConfig({
	...config,
	failOnWarn: false,
	exports: {
		...(typeof config.exports === "object" ? config.exports : {}),
		// The application services and the Postgres adapter are grouped under
		// `src/application/` and `src/adapter/`, but their public subpaths are
		// the short `@itsrose/auth-resources/generations`,
		// `@itsrose/auth-resources/voices` and
		// `@itsrose/auth-resources/registry`. Naming the entries is what makes
		// them, so each follows `devExports` on its own.
		// `./plugin` only mirrors the value tsdown generated for `./plugin-server`.
		customExports: (exports) => ({
			...exports,
			"./plugin": exports["./plugin-server"],
		}),
	},
	format: ["esm"],
	entry: [
		"src/index.ts",
		{ registry: "./src/adapter/postgres.ts" },
		{ generations: "./src/application/generations.ts" },
		{ voices: "./src/application/voices.ts" },
		"src/plugin-server.ts",
		"src/schema/index.ts",
		"src/types.ts",
	],
});
