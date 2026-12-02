import { FAQ_ITEMS } from "@/config/landing";
import { config } from "@/config/site";
import { ChevronDown } from "@gravity-ui/icons";
import { Accordion, Card, Link } from "@heroui/react";
import { SectionHeader } from "./section-header";

/**
 * Only answers that can be checked against this repository: modules, auth,
 * metering, the OpenAPI surface, async task routes and support channels.
 */
export function FaqSection() {
	return (
		<section
			aria-labelledby="faq-heading"
			className="border-border/60 border-b"
			id="faq"
		>
			<div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
					<div className="lg:col-span-5">
						<SectionHeader
							description="How the surface is organised, how requests are authenticated and metered, and where to read the exact contract."
							eyebrow="Questions"
							id="faq-heading"
							title="Straight answers about the API."
						/>

						<Card className="mt-8" variant="secondary">
							<Card.Header>
								<Card.Title>Still stuck?</Card.Title>
								<Card.Description>
									Email support or ask in the community
									Discord. Service status is published
									separately.
								</Card.Description>
							</Card.Header>
							<Card.Content className="mt-3 flex flex-col gap-1.5 text-sm">
								<a
									className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
									href={`mailto:${config.links.supportEmail}`}
								>
									{config.links.supportEmail}
								</a>
								<Link
									className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
									href={config.links.statusUrl}
									rel="noopener noreferrer"
									target="_blank"
								>
									status.itsrose.net
								</Link>
							</Card.Content>
						</Card>
					</div>

					<div className="lg:col-span-7">
						<Accordion className="w-full space-y-3">
							{FAQ_ITEMS.map((item) => (
								<Accordion.Item
									className="border border-border bg-surface px-5 py-2 transition-colors hover:border-accent/40"
									key={item.title}
								>
									<Accordion.Heading>
										<Accordion.Trigger className="flex w-full items-center justify-between py-3 text-left font-semibold text-foreground text-sm sm:text-base">
											<span>{item.title}</span>
											<Accordion.Indicator className="ml-4 transition-transform duration-200">
												<ChevronDown className="size-4 text-muted" />
											</Accordion.Indicator>
										</Accordion.Trigger>
									</Accordion.Heading>
									<Accordion.Panel>
										<Accordion.Body className="pt-1 pb-4 text-muted text-xs leading-relaxed sm:text-sm">
											{item.content}
										</Accordion.Body>
									</Accordion.Panel>
								</Accordion.Item>
							))}
						</Accordion>
					</div>
				</div>
			</div>
		</section>
	);
}
