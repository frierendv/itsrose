/**
 * Landing-page content.
 *
 * Every value in this file is derived from a real source in this repository.
 * Sources are cited next to each block; do not add claims that cannot be
 * traced back the same way.
 */

/**
 * The seven upstream modules of the public `/v1` surface.
 *
 * Source:
 * - `packages/api-routes/src/options.ts` (`ROUTE_MODULE_PREFIXES`).
 * - Route files under `packages/api-routes/src/<module>/routes/`.
 * - Endpoint inventory pinned by `apps/api/__tests__/__snapshots__/openapi-snapshot.test.ts.snap`
 *   (26 public `/v1` paths at the time of writing).
 */
export const SERVICES = [
	{
		key: "audio",
		index: "01",
		name: "Audio",
		upstream: "ElevenLabs",
		description:
			"Text to speech, multi-speaker dialogue, voice cloning, speech to speech, and music composition.",
		modulePath: "/v1/audio",
		routes: [
			"get_models",
			"get_voices",
			"text_to_speech",
			"text_to_speech/with_timestamp",
			"text_to_dialogue",
			"create_clone_voice",
			"speech_to_speech",
			"music_compose",
			"music_compose_plan",
			"voices/{voice_id}",
		],
	},
	{
		key: "character_ai",
		index: "02",
		name: "Character chat",
		upstream: "Character.AI",
		description:
			"Search characters, read their profile, and send a message to an existing character.",
		modulePath: "/v1/character_ai",
		routes: ["search_character", "character_info", "send_message"],
	},
	{
		key: "mtxx",
		index: "03",
		name: "Image editing",
		upstream: "Meitu MTXX",
		description:
			"Image restoration, background removal, clothes segmentation, outpainting, expression generation and hairstyle transfer.",
		modulePath: "/v1/mtxx",
		routes: [
			"image_restoration",
			"remove_bg",
			"clothes_segmentation",
			"outpainting",
			"expression_generation",
			"versatile_hairstyle",
			"get_task",
		],
	},
	{
		key: "pixverse",
		index: "04",
		name: "Video generation",
		upstream: "PixVerse",
		description:
			"Text to video and image to video with task polling through the shared task endpoint.",
		modulePath: "/v1/pixverse",
		routes: ["text_to_video", "image_to_video", "get_task"],
	},
	{
		key: "remini",
		index: "05",
		name: "Image enhancement",
		upstream: "Remini",
		description:
			"Create an enhancement task and collect the result through the task endpoint.",
		modulePath: "/v1/remini",
		routes: ["create_task"],
	},
	{
		key: "instagram",
		index: "06",
		name: "Instagram media",
		upstream: "Instagram",
		description:
			"Resolve public Instagram media and return its downloadable assets.",
		modulePath: "/v1/instagram",
		routes: ["get_media"],
	},
	{
		key: "tiktok",
		index: "07",
		name: "TikTok media",
		upstream: "TikTok",
		description:
			"Fetch TikTok content metadata and media URLs through a validated response shape.",
		modulePath: "/v1/tiktok",
		routes: ["get_content"],
	},
] as const;

/** Number of public `/v1` endpoints, derived from `SERVICES` above. */
export const ENDPOINT_COUNT = SERVICES.reduce(
	(total, service) => total + service.routes.length,
	0
);

export const SERVICE_COUNT = SERVICES.length;

/**
 * The proof points shown under the hero.
 *
 * All four are countable facts, not performance claims: there is no latency,
 * uptime or retention telemetry anywhere in this repository.
 */
export const PROOF_POINTS = [
	`${SERVICE_COUNT} upstream services`,
	`${ENDPOINT_COUNT} public endpoints`,
	"OpenAPI 3.0 document",
	"4 request-quota plans",
] as const;

/**
 * Plan catalogue.
 *
 * Source: `packages/auth/billing/src/domain/constants.ts`
 * (`FREE_PLAN`, `HOBBY_PLAN`, `PRO_PLAN`, `BUSINESS_PLAN`).
 * Prices are Indonesian Rupiah per month; `quota_requests: null` is the
 * Business plan's unlimited monthly allowance.
 */
export const PLANS = [
	{
		id: "free",
		name: "Free",
		description: "Get started with the API at no cost.",
		price: "Rp0",
		period: "forever",
		rpm: "10 RPM",
		quota: "10.000 requests / month",
		features: [
			"24-hour request logs",
			"Basic analytics",
			"Community support",
		],
		highlighted: false,
	},
	{
		id: "hobby",
		name: "Hobby",
		description: "For personal projects and small applications.",
		price: "Rp60.000",
		period: "per month",
		rpm: "60 RPM",
		quota: "500.000 requests / month",
		features: [
			"7-day request logs",
			"Basic analytics",
			"Webhooks",
			"Email support",
		],
		highlighted: false,
	},
	{
		id: "pro",
		name: "Pro",
		description: "For production applications and growing projects.",
		price: "Rp160.000",
		period: "per month",
		rpm: "300 RPM",
		quota: "2.000.000 requests / month",
		features: [
			"30-day request logs",
			"Advanced analytics",
			"Webhooks",
			"Priority support",
		],
		highlighted: true,
	},
	{
		id: "business",
		name: "Business",
		description: "For high-volume applications and growing businesses.",
		price: "Rp400.999",
		period: "per month",
		rpm: "1.000 RPM",
		quota: "Unlimited requests",
		features: [
			"90-day request logs",
			"Advanced analytics",
			"Webhooks",
			"Priority support",
		],
		highlighted: false,
	},
] as const;

/**
 * Verifiable answers only. Anything that would need retention, SLA or
 * compliance telemetry that this repository does not have is omitted.
 */
export const FAQ_ITEMS = [
	{
		title: "Which services can I call through one key?",
		content:
			"Seven upstream modules: audio (text to speech, dialogue, voice cloning, speech to speech, music), Character.AI chat, MTXX image editing, PixVerse video generation, Remini enhancement, Instagram media and TikTok media. Each module lives under its own /v1/<module> namespace and is listed in the API reference.",
	},
	{
		title: "How do requests authenticate?",
		content:
			"API keys are created in the ItsRose dashboard and sent as a standard bearer token: Authorization: Bearer sk_... Keys are scoped to your account; the dashboard also exposes request logs and usage.",
	},
	{
		title: "How is usage metered?",
		content:
			"Two independent controls per plan: a per-minute request rate limit (10 / 60 / 300 / 1.000 RPM from Free to Business) and a monthly request quota (10.000 / 500.000 / 2.000.000 / unlimited). Plans are billed in Indonesian Rupiah; there is no separate credit system.",
	},
	{
		title: "Where is the exact API contract?",
		content:
			"The public surface is versioned under /v1 and published as an OpenAPI 3.0 document at /openapi.json, generated from the route schemas. The interactive reference at /api-reference renders that same document and includes a request builder.",
	},
	{
		title: "Do generation routes return results immediately?",
		content:
			"Audio routes return the payload inline: base64 audio, or a URL when the response-audio-format: url header is used. Long-running image and video modules — MTXX, PixVerse and Remini — create a task and are collected through their get_task / create_task endpoints.",
	},
	{
		title: "Where do I follow changes or get help?",
		content:
			"Support is available at support@itsrose.net, the community lives on Discord, the source is on GitHub, and service status is published at status.itsrose.net.",
	},
] as const;

/**
 * A real request: `POST /v1/audio/text_to_speech` (ElevenLabs).
 *
 * Source: `packages/api-routes/src/audio/routes/text-to-speech.ts` and
 * `packages/features/elevenlabs/src/zod-schema/request/text-to-speech.ts`
 * (`text` and `voice_id`, optional `model_id` / `output_format`).
 */
export const HERO_REQUEST = `curl -X POST "$ITSROSE_BASE_URL/v1/audio/text_to_speech" \\
  -H "Authorization: Bearer sk_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "ItsRose exposes seven media services behind one key.",
    "voice_id": "YOUR_VOICE_ID",
    "model_id": "eleven_multilingual_v2"
  }'`;

/**
 * The real response envelope.
 *
 * Source: `packages/internal/api-response/src/zod-schema/schema.ts`
 * (`SuccessSchema`, `FailureSchema`) and the audio response schema
 * (`audio`: base64 payload or URL, depending on `response-audio-format`).
 */
export const HERO_RESPONSE = `{
  "ok": true,
  "code": 1000,
  "message": "OK",
  "data": {
    "audio": "<base64 audio or url>"
  },
  "errors": null,
  "meta": {}
}`;

/** Failure envelope, for the error-handling card. */
export const ERROR_RESPONSE = `{
  "ok": false,
  "code": 1404,
  "message": "Voice not found",
  "data": null,
  "errors": { "voice_id": "not accessible" },
  "meta": {}
}`;

export const AUTH_HEADER = "Authorization: Bearer sk_...";
