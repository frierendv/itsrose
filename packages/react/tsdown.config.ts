import { mergeConfig, reactConfig } from "@itsrose/standard/tsdown";
import { defineConfig } from "tsdown";

/**
 * Whether this build resolves subpaths to `./dist/` instead of `./src/`.
 *
 * `customExports` has to agree with the preset's `devExports`, which turns off
 * in a production or build-phase build — not in a publish build.
 */
const useBundledExports =
	process.env.NODE_ENV === "production" ||
	process.env.BUILDING === "true" ||
	process.env.NEXT_PHASE === "phase-production-build";

export default defineConfig(
	mergeConfig(reactConfig, {
		exports: {
			packageJson: false,
			// `isPublish` is true for the separate `publishConfig` pass, which
			// always describes the bundled output regardless of this build's mode.
			customExports: (exports, { isPublish }) => ({
				...exports,
				// The stylesheet is copied verbatim by `copy`, not bundled as an
				// entry, so there is no generated subpath to mirror: this one has
				// to name the directory itself.
				"./styles": `./${
					isPublish || useBundledExports ? "dist" : "src"
				}/styles/index.css`,
				"./package.json": "./package.json",
			}),
		},
		inputOptions: {
			onLog(level, log, defaultHandler) {
				if (log.code === "MODULE_LEVEL_DIRECTIVE") {
					return;
				}
				defaultHandler(level, log);
			},
		},
		outputOptions: {
			exports: "named",
			preserveModules: true,
		},
		unused: { enabled: true, ignore: ["react-dom", "tailwindcss"] },
		copy: ["./src/styles"],
		entry: {
			index: "./src/index.ts",
			core: "./src/core/index.ts",
			utils: "./src/utils/index.ts",
			"hooks/*": ["./src/hooks/*.ts", "!./src/hooks/index.ts"],
			"*": "./src/components/*/index.ts",
		},
	})
);
