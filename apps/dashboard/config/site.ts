function asNextPublic(envKey: string) {
	return "NEXT_PUBLIC_" + envKey;
}

function resolveAppBaseUrl(): URL {
	return new URL(
		process.env[asNextPublic("APP_BASE_URL")] ||
			"https://dash.itsrose.my.id"
	);
}

const APP_BASE_URL = resolveAppBaseUrl();

/**
 * A public origin the sidebar can use in an external link.
 *
 * `SidebarItem.url` accepts only `/${string}`, `https://${string}` or
 * `http://${string}`, so the value is narrowed instead of cast blindly.
 */
type WebBaseUrl = `https://${string}` | `http://${string}`;

function resolveWebBaseUrl(): WebBaseUrl {
	const value = (
		process.env.NEXT_PUBLIC_WEB_BASE_URL || "https://itsrose.my.id"
	).replace(/\/+$/, "");

	return value.startsWith("https://") || value.startsWith("http://")
		? (value as WebBaseUrl)
		: "https://itsrose.my.id";
}

export const config = {
	/**  ----------------- site config -----------------  */
	/** `NEXT_PUBLIC_APP_NAME` */
	APP_NAME: process.env[asNextPublic("APP_NAME")] || "ItsRose",
	/** `NEXT_PUBLIC_APP_TITLE` */
	APP_TITLE: process.env[asNextPublic("APP_TITLE")] || "ItsRose Platform",
	/** `NEXT_PUBLIC_APP_BASE_URL` */
	APP_BASE_URL,
	/** `NEXT_PUBLIC_APP_DESCRIPTION` */
	APP_DESCRIPTION:
		process.env[asNextPublic("APP_DESCRIPTION")] ||
		"ItsRose provide you an easy to integrate APIs.",

	/**  ----------------- auth config -----------------  */
	/**
	 * `NEXT_PUBLIC_AUTH_BASE_URL`
	 * Falls back to the app origin so server-side calls (proxy) and the
	 * browser client resolve against the same deployment.
	 */
	AUTH_BASE_URL:
		process.env[asNextPublic("AUTH_BASE_URL")] || APP_BASE_URL.origin,

	/**  ----------------- cross-app config -----------------  */
	/**
	 * `NEXT_PUBLIC_WEB_BASE_URL`
	 * Public origin of the marketing / API-reference web app. This repository
	 * does not record a canonical production web origin; the apex convention
	 * is used as the fallback and can be overridden at build time.
	 *
	 * Read as a static `process.env` member so Next.js can inline the value.
	 */
	WEB_BASE_URL: resolveWebBaseUrl(),

	/**  ----------------- author config -----------------  */
	authors: {
		github: {
			/** `NEXT_PUBLIC_AUTHOR_GITHUB_TITLE` */
			title: process.env[asNextPublic("AUTHOR_GITHUB_TITLE")],
			/** `NEXT_PUBLIC_AUTHOR_GITHUB_URL` */
			url: process.env[asNextPublic("AUTHOR_GITHUB_URL")],
		},
	},
};
