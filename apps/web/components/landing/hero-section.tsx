import { GridPattern } from "@/components/ui/grid-pattern";
import { HERO_REQUEST, HERO_RESPONSE, PROOF_POINTS } from "@/config/landing";
import { dashboardLinks } from "@/config/site";
import { Chip, Tabs } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import NextLink from "next/link";
import { CodeBlock } from "./code-block";

/**
 * Hero: the product proposition plus a real request/response pair.
 *
 * The request targets `POST /v1/audio/text_to_speech` and the response is the
 * shared envelope; both come from `config/landing.ts` with source citations.
 * No latency, uptime or customer counts are rendered here on purpose.
 */
export function HeroSection() {
	return (
		<section
			aria-labelledby="hero-heading"
			className="relative overflow-hidden border-border/60 border-b"
			id="overview"
		>
			<GridPattern
				height={44}
				squares={[
					[4, 3],
					[9, 5],
					[14, 2],
					[18, 7],
					[22, 4],
					[27, 1],
					[30, 6],
				]}
				strokeDasharray="3 5"
				width={44}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-56 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]"
			/>

			<div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:pt-24 lg:pb-28">
				<div className="flex flex-col items-start lg:col-span-6">
					<div className="flex flex-wrap items-center gap-2">
						<Chip color="accent" size="sm" variant="soft">
							OpenAPI 3.0
						</Chip>
						<Chip size="sm" variant="tertiary">
							/v1 surface
						</Chip>
					</div>

					<h1
						className="mt-6 max-w-xl font-bold text-4xl text-foreground leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
						id="hero-heading"
					>
						One API for media and social AI.
					</h1>

					<p className="mt-5 max-w-xl text-base text-muted leading-relaxed sm:text-lg">
						ItsRose puts seven media and social AI services behind
						one key: text to speech, voice cloning, character chat,
						image editing, video generation, and media extraction
						from Instagram and TikTok. One versioned surface, one
						request envelope, one OpenAPI document.
					</p>

					<div className="mt-8 flex flex-wrap items-center gap-3">
						<NextLink
							className={buttonVariants({
								size: "lg",
								variant: "primary",
							})}
							href={dashboardLinks.signUp}
						>
							Get an API key
						</NextLink>
						<a
							className={buttonVariants({
								size: "lg",
								variant: "outline",
							})}
							href="/api-reference"
						>
							API reference
						</a>
					</div>

					<ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-border/60 border-t pt-5">
						{PROOF_POINTS.map((point) => (
							<li
								className="font-mono text-[11px] text-muted uppercase tracking-wide"
								key={point}
							>
								{point}
							</li>
						))}
					</ul>
				</div>

				<div className="lg:col-span-6">
					<Tabs className="w-full" defaultSelectedKey="request">
						<Tabs.ListContainer>
							<Tabs.List aria-label="Request and response example">
								<Tabs.Tab id="request">
									Request
									<Tabs.Indicator />
								</Tabs.Tab>
								<Tabs.Tab id="response">
									Response
									<Tabs.Indicator />
								</Tabs.Tab>
							</Tabs.List>
						</Tabs.ListContainer>
						<Tabs.Panel className="pt-4" id="request">
							<CodeBlock
								code={HERO_REQUEST}
								label="POST /v1/audio/text_to_speech"
							/>
						</Tabs.Panel>
						<Tabs.Panel className="pt-4" id="response">
							<CodeBlock
								code={HERO_RESPONSE}
								label="200 application/json"
							/>
						</Tabs.Panel>
					</Tabs>
					<p className="mt-3 text-muted text-xs leading-relaxed">
						The example uses the audio module. The exact contract
						for every module lives in the{" "}
						<a
							className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
							href="/openapi.json"
						>
							OpenAPI document
						</a>
						.
					</p>
				</div>
			</div>
		</section>
	);
}
