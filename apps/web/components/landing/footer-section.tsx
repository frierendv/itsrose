import { LogoIcon } from "@/components/logo";
import { ThemeSwitch } from "@/components/theme-switch";
import { config } from "@/config/site";
import NextLink from "next/link";

/**
 * Minimal footer: brand, one line, and the links that actually need to exist.
 * The module catalogue, pricing grid and contact details live in the page
 * body, so repeating them here only made the page heavier.
 */
export function FooterSection() {
	return (
		<footer className="border-border/60 border-t">
			<div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
				<NextLink
					className="flex items-center gap-2 font-bold text-foreground text-sm"
					href="/"
				>
					<LogoIcon aria-hidden size={18} />
					{config.appName}
				</NextLink>

				<p className="order-last text-muted text-xs sm:order-none">
					© ItsRose. All rights reversed.
				</p>

				<div className="flex items-center gap-4 text-xs">
					<a
						className="text-muted transition-colors hover:text-foreground"
						href={config.links.apiReference}
					>
						API reference
					</a>
					<a
						className="text-muted transition-colors hover:text-foreground"
						href={config.links.github.url}
						rel="noopener noreferrer"
						target="_blank"
					>
						GitHub
					</a>
					<NextLink
						className="text-muted transition-colors hover:text-foreground"
						href="/terms"
					>
						Terms
					</NextLink>
					<NextLink
						className="text-muted transition-colors hover:text-foreground"
						href="/privacy-policy"
					>
						Privacy
					</NextLink>
					<ThemeSwitch />
				</div>
			</div>
		</footer>
	);
}
