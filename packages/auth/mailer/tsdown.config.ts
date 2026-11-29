import { config, mergeConfig } from "@itsrose/standard/tsdown";
import { defineConfig } from "tsdown";

export default defineConfig(
	mergeConfig(config, {
		failOnWarn: false,
		exports: {
			...(typeof config.exports === "object" ? config.exports : {}),
			// `./plugin` only mirrors the value tsdown generated for
			// `./plugin-server`, so it follows `devExports` into `./src` or
			// `./dist` along with it.
			customExports: (exports) => ({
				...exports,
				"./plugin": exports["./plugin-server"],
			}),
		},
		format: ["esm"],
		entry: [
			"src/index.ts",
			"src/client.ts",
			"src/env.ts",
			"src/renderer.ts",
			"src/service.ts",
			"src/plugin-server.ts",
			"src/types.ts",
		],
		unused: {
			ignore: [
				// `@better-auth-ui/heroui/email` imports `@better-auth-ui/react/email`
				// at runtime, and that imports `react-email`. Neither name appears
				// in this package's own source, so the scan cannot see them.
				"@better-auth-ui/react",
				"react-email",
			],
		},
	})
);
