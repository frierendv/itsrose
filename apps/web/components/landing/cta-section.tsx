import { config, dashboardLinks } from "@/config/site";
import { buttonVariants } from "@heroui/styles";
import NextLink from "next/link";

/**
 * Closing call to action. Links point at the real dashboard, the public
 * reference, the published OpenAPI document and the status page.
 */
export function CtaSection() {
	return (
		<section className="border-border/60 border-b" id="get-started">
			<div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
				<div className="relative overflow-hidden rounded-[var(--radius)] border border-accent/30 bg-surface-secondary px-6 py-14 sm:px-10">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--accent),transparent_65%)] opacity-12"
					/>

					<div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
						<div className="max-w-xl">
							<h2 className="font-bold text-3xl text-foreground tracking-tight sm:text-4xl">
								Ship on one key.
							</h2>
							<p className="mt-3 text-base text-muted leading-relaxed">
								Create an account, generate a key, and call any
								of the seven modules. The interactive reference
								and the OpenAPI document are public — no account
								needed to read them.
							</p>
						</div>

						<div className="flex flex-col gap-3 sm:flex-row">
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
								href={config.links.apiReference}
							>
								Read the reference
							</a>
						</div>
					</div>

					<div className="relative mt-10 flex flex-wrap gap-x-6 gap-y-2 border-border/60 border-t pt-5 font-mono text-[11px] text-muted uppercase tracking-wide">
						<a
							className="hover:text-foreground"
							href={config.links.openapi}
						>
							{config.links.openapi}
						</a>
						<a
							className="hover:text-foreground"
							href={config.links.statusUrl}
							rel="noopener noreferrer"
							target="_blank"
						>
							System status
						</a>
						<a
							className="hover:text-foreground"
							href={config.links.discordUrl}
							rel="noopener noreferrer"
							target="_blank"
						>
							Discord
						</a>
						<a
							className="hover:text-foreground"
							href={`mailto:${config.links.supportEmail}`}
						>
							{config.links.supportEmail}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
