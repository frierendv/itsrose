import { config } from "@itsrose/standard/tsdown";
import { defineConfig } from "tsdown";

export default defineConfig({
	...config,
	failOnWarn: false,
	deps: {
		...config.deps,
		dts: {
			neverBundle: true,
		},
	},
	format: ["esm"],
	entry: [
		"src/index.ts",
		"src/types.ts",
		"src/server.ts",
		"src/schema/index.ts",
		{ "plugin-server": "./src/plugin/plugin-server.ts" },
		{ "plugin-client": "./src/plugin/plugin-client.ts" },
	],
	exports: {
		...(typeof config.exports === "object" ? config.exports : {}),
		// Naming the plugin entries is what makes the short `./plugin-server` and
		// `./plugin-client` subpaths, so each follows `devExports` on its own.
		// `./plugin` only mirrors the value tsdown generated for `./plugin-server`.
		customExports: (exports) => ({
			...exports,
			"./plugin": exports["./plugin-server"],
		}),
	},
});
