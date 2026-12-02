import { LogoIcon } from "@/components/logo";
import { ThemeSwitch } from "@/components/theme-switch";
import { SERVICES } from "@/config/landing";
import { config, dashboardLinks } from "@/config/site";
import { Separator } from "@heroui/react";
import NextLink from "next/link";

const NAV_COLUMNS = [
	{
		title: "API",
		links: [
			{
				label: "API reference",
				href: "/api-reference",
				external: false,
				raw: true,
			},
			{
				label: "OpenAPI document",
				href: "/openapi.json",
				external: false,
			},
			{ label: "API surface", href: "#services", external: false },
			{
				label: "Integration model",
				href: "#developers",
				external: false,
			},
		],
	},
	{
		title: "Product",
		links: [
			{ label: "Pricing", href: "#pricing", external: false },
			{ label: "FAQ", href: "#faq", external: false },
			{ label: "Dashboard", href: dashboardLinks.signIn, external: true },
		],
	},
	{
		title: "Project",
		links: [
			{ label: "GitHub", href: config.links.github.url, external: true },
			{ label: "Discord", href: config.links.discordUrl, external: true },
			{ label: "Terms", href: "/terms", external: false },
			{
				label: "Privacy policy",
				href: "/privacy-policy",
				external: false,
			},
		],
	},
] as const;

/**
 * Footer. The module list comes from the same content source as the services
 * grid, and every external link is a real destination (dashboard, Discord,
 * GitHub, support mailbox).
 */
export function FooterSection() {
	return (
		<footer className="w-full">
			<div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
					<div className="lg:col-span-4">
						<NextLink
							className="flex items-center gap-2 font-bold text-foreground text-lg"
							href="/"
						>
							<LogoIcon aria-hidden size={24} />
							{config.appName}
						</NextLink>
						<p className="mt-4 max-w-xs text-muted text-sm leading-relaxed">
							One API for media and social AI services, billed on
							request quotas and documented with OpenAPI.
						</p>
						<a
							className="mt-4 inline-block text-muted text-sm underline decoration-border underline-offset-4 hover:text-foreground"
							href={`mailto:${config.links.supportEmail}`}
						>
							{config.links.supportEmail}
						</a>
					</div>

					{NAV_COLUMNS.map((column) => (
						<div className="lg:col-span-2" key={column.title}>
							<div className="font-mono text-[11px] text-muted uppercase tracking-wider">
								{column.title}
							</div>
							<ul className="mt-3 flex flex-col gap-2">
								{column.links.map((link) => (
									<li key={link.label}>
										{link.external ? (
											<a
												className="text-foreground text-sm hover:text-accent"
												href={link.href}
												rel="noopener noreferrer"
												target="_blank"
											>
												{link.label}
											</a>
										) : "raw" in link && link.raw ? (
											// Route handlers, not pages: a client
											// navigation would request an RSC payload
											// the handler does not serve.
											<a
												className="text-foreground text-sm hover:text-accent"
												href={link.href}
											>
												{link.label}
											</a>
										) : (
											<NextLink
												className="text-foreground text-sm hover:text-accent"
												href={link.href}
											>
												{link.label}
											</NextLink>
										)}
									</li>
								))}
							</ul>
						</div>
					))}

					<div className="lg:col-span-2">
						<div className="font-mono text-[11px] text-muted uppercase tracking-wider">
							Modules
						</div>
						<ul className="mt-3 flex flex-col gap-2">
							{SERVICES.map((service) => (
								<li key={service.key}>
									<NextLink
										className="font-mono text-muted text-xs hover:text-foreground"
										href="#services"
									>
										{service.modulePath}
									</NextLink>
								</li>
							))}
						</ul>
					</div>
				</div>

				<Separator className="my-8" />

				<div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
					<p className="max-w-md text-muted text-xs leading-relaxed">
						© ItsRose. One versioned API, one typed envelope, one
						published OpenAPI contract — that is the whole
						integration surface.
					</p>
					<ThemeSwitch />
				</div>
			</div>
		</footer>
	);
}
