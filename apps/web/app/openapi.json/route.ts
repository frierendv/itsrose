import { connection } from "next/server";

/**
 * Same-origin proxy for the public OpenAPI document.
 *
 * The browser never talks to the API origin just to load the schema: Scalar
 * fetches `/openapi.json` from this app, this handler fetches
 * `${API_URL}/openapi.json` server-side and caches the body for five minutes.
 *
 * Failure behaviour: while a cached copy exists it is served (stale), and only
 * a cold cache produces a 502 with a small JSON body. The route is public on
 * the API side (`apps/api/src/plugins/openapi/swagger.ts`), so no credentials
 * are involved.
 */

const OPENAPI_PATH = "/openapi.json";
const CACHE_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 10_000;

type CachedDocument = {
	body: string;
	fetchedAt: number;
};

let cache: CachedDocument | null = null;

function resolveApiOrigin(): string {
	const value = process.env.API_URL?.trim();
	return (value || "http://localhost:3001").replace(/\/+$/, "");
}

function jsonResponse(body: string, cacheState: "HIT" | "MISS" | "STALE") {
	return new Response(body, {
		headers: {
			"cache-control":
				"public, max-age=0, s-maxage=300, stale-while-revalidate=600",
			"content-type": "application/json; charset=utf-8",
			"x-openapi-cache": cacheState,
		},
		status: 200,
	});
}

export async function GET() {
	// Request-time only: `connection()` stops prerendering under `cacheComponents`.
	await connection();

	const now = Date.now();

	if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
		return jsonResponse(cache.body, "HIT");
	}

	try {
		const upstream = await fetch(`${resolveApiOrigin()}${OPENAPI_PATH}`, {
			cache: "no-store",
			headers: { accept: "application/json" },
			signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		});

		if (!upstream.ok) {
			throw new Error(`upstream responded ${upstream.status}`);
		}

		const body = await upstream.text();
		const parsed: unknown = JSON.parse(body);

		if (typeof parsed !== "object" || parsed === null) {
			throw new Error("upstream document is not a JSON object");
		}

		cache = { body, fetchedAt: now };

		return jsonResponse(body, "MISS");
	} catch {
		if (cache) {
			return jsonResponse(cache.body, "STALE");
		}

		return Response.json(
			{
				ok: false,
				message:
					"The OpenAPI document is temporarily unavailable. Try again later.",
			},
			{ status: 502 }
		);
	}
}
