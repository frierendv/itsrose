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
	unused: {
		enabled: true,
		ignore: ["zod"],
	},
	exports: {
		...(typeof config.exports === "object" ? config.exports : {}),
		// The plugin lives at `src/plugin/plugin-server.ts`, so naming the entry
		// is what makes it the short `./plugin-server` subpath; hand-writing the
		// path per mode is how a `./src` one survives a production build.
		// `./plugin` only mirrors the value tsdown generated for it.
		customExports: (exports) => ({
			...exports,
			"./plugin": exports["./plugin-server"],
		}),
	},
	format: ["esm"],
	entry: [
		"src/index.ts",
		"src/server.ts",
		"src/env.ts",
		"src/client/index.ts",
		{ "plugin-server": "./src/plugin/plugin-server.ts" },
		{ "plugin-client": "./src/plugin/plugin-client.ts" },
		"src/schema/index.ts",
		"src/types.ts",
	],
});
