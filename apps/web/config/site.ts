/**
 * Static site configuration.
 *
 * Everything here is a real destination or a documented assumption:
 * - `dashboardUrl` mirrors the canonical dashboard default in
 *   `apps/dashboard/config/site.ts` (`https://dash.itsrose.my.id`).
 * - `supportEmail` and `statusUrl` are the values already shipped by
 *   `apps/waf-page` (`support@itsrose.net`, `https://status.itsrose.net`).
 * - `apiBaseUrl` is the public API origin used in code samples. The repository
 *   has no canonical production API origin; it defaults to the `api.` subdomain
 *   convention and can be overridden with `NEXT_PUBLIC_API_URL` at build time.
 */
export const config = {
	appName: "ItsRose",
	appDescription:
		"One API for media and social AI services: audio, character chat, image editing, video generation and social extraction.",
	links: {
		github: {
			name: "FrierenDv (xct007)",
			url: "https://github.com/xct007",
		},
		dashboardUrl: "https://dash.itsrose.my.id",
		supportEmail: "support@itsrose.net",
		statusUrl: "https://status.itsrose.net",
		discordUrl: "https://discord.gg/FmpN6s4gU4",
		apiReference: "/api-reference",
		openapi: "/openapi.json",
	},
	apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? "https://api.itsrose.my.id",
} as const;

export const dashboardLinks = {
	signIn: `${config.links.dashboardUrl}/sign-in`,
	signUp: `${config.links.dashboardUrl}/sign-up`,
	billing: `${config.links.dashboardUrl}/account/billing`,
} as const;
