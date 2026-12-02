import { ApiReference } from "@scalar/nextjs-api-reference";
import type { ApiReferenceConfiguration } from "@scalar/nextjs-api-reference";
import { connection } from "next/server";

/**
 * Standalone Scalar API reference.
 *
 * `@scalar/nextjs-api-reference` returns a route handler that renders Scalar's
 * own HTML document; it cannot be embedded inside an app layout (a `route.ts`
 * and a `page.tsx` cannot share a path). The site navbar/footer link here.
 *
 * The OpenAPI document has no `servers` block and no `securitySchemes` of its
 * own, so both are supplied here, exactly like the dashboard did before the
 * reference moved into the web app.
 */

const CUSTOM_CSS = `
:root {
  --scalar-font: "Red Hat Display", ui-sans-serif, system-ui, sans-serif;
  --scalar-color-accent: oklch(68% 0.245 352);
}
.dark-mode {
  --scalar-color-accent: oklch(70% 0.255 352);
}
`;

function buildConfiguration(): Partial<ApiReferenceConfiguration> {
	// `API_URL` is server-only and read per request, so a standalone deployment
	// can change the upstream origin without rebuilding.
	const apiOrigin = (
		process.env.API_URL?.trim() || "http://localhost:3001"
	).replace(/\/+$/, "");

	return {
		url: "/openapi.json",
		pageTitle: "ItsRose API Reference",
		metaData: {
			title: "ItsRose API Reference",
			description:
				"Interactive reference for the ItsRose /v1 API surface, generated from the published OpenAPI 3.0 document.",
			ogImage: "/web-app-manifest-512x512.png",
		},
		favicon: "/favicon.ico",
		servers: [{ url: apiOrigin, description: "ItsRose API" }],
		authentication: {
			preferredSecurityScheme: "bearerAuth",
			securitySchemes: {
				bearerAuth: {
					type: "http",
					scheme: "bearer",
					description:
						"Create an API key in the ItsRose dashboard and send it as a bearer token.",
				},
			},
		},
		theme: "default",
		darkMode: true,
		hideClientButton: true,
		persistAuth: false,
		telemetry: false,
		showDeveloperTools: "never",
		documentDownloadType: "both",
		_integration: "nextjs",
		customCss: CUSTOM_CSS,
	};
}

// `connection()` keeps this route request-time under `cacheComponents`, so the
// document is never prerendered with build-time environment values.
export const GET = ApiReference(async () => {
	await connection();
	return buildConfiguration();
});
