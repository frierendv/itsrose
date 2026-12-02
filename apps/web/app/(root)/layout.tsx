import { LogoIcon } from "@/components/logo";
import { ThemeSwitch } from "@/components/theme-switch";
import { config, dashboardLinks } from "@/config/site";
import { Link } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { Navbar } from "@itsrose/react";
import NextLink from "next/link";
import type { PropsWithChildren } from "react";

const NAVBAR_ITEMS = [
	{ title: "API surface", href: "/#services" },
	{ title: "Integration", href: "/#developers" },
	{ title: "Pricing", href: "/#pricing" },
	{ title: "FAQ", href: "/#faq" },
	{ title: "API reference", href: config.links.apiReference },
];

export default function AppLayout({ children }: PropsWithChildren) {
	return (
		<div className="flex flex-1 flex-col">
			<Navbar isBordered maxWidth="2xl" position="sticky">
				<Navbar.Content justify="start">
					<Navbar.Item>
						<Navbar.Brand
							as={Link}
							className="flex items-center gap-2 font-bold text-lg no-underline hover:text-accent/80"
							href="/"
						>
							<LogoIcon aria-hidden size={24} />
							{config.appName}
						</Navbar.Brand>
					</Navbar.Item>
				</Navbar.Content>

				<Navbar.Content
					className="flex flex-row items-center gap-1 max-md:hidden"
					justify="center"
				>
					{NAVBAR_ITEMS.map((item) => (
						<Navbar.Item key={item.href}>
							<Link
								className="px-2 py-1 text-muted text-xs transition-colors hover:text-foreground"
								href={item.href}
							>
								{item.title}
							</Link>
						</Navbar.Item>
					))}
				</Navbar.Content>

				<Navbar.Content className="gap-2" justify="end">
					<Navbar.Item>
						<ThemeSwitch />
					</Navbar.Item>
					<Navbar.Item>
						<NextLink
							className={buttonVariants({
								size: "sm",
								variant: "outline",
							})}
							href={dashboardLinks.signIn}
						>
							Sign in
						</NextLink>
					</Navbar.Item>
					<Navbar.Item className="max-sm:hidden">
						<NextLink
							className={buttonVariants({
								size: "sm",
								variant: "primary",
							})}
							href={dashboardLinks.signUp}
						>
							Get API key
						</NextLink>
					</Navbar.Item>
				</Navbar.Content>
			</Navbar>
			<main className="flex min-h-[calc(100svh-4rem)] w-full flex-col">
				{children}
			</main>
		</div>
	);
}
