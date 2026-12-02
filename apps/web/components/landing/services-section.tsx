import { ENDPOINT_COUNT, SERVICES } from "@/config/landing";
import { Card, Chip } from "@heroui/react";
import { SectionHeader } from "./section-header";

const VISIBLE_ROUTES = 4;

/**
 * The full public surface, module by module. Route names are copied from
 * `packages/api-routes/src/<module>/routes/` and pinned in the OpenAPI snapshot;
 * nothing here is a paraphrase of a capability the API does not expose.
 */
export function ServicesSection() {
	return (
		<section
			aria-labelledby="services-heading"
			className="border-border/60 border-b"
			id="services"
		>
			<div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
				<SectionHeader
					description={`Seven upstream modules, ${ENDPOINT_COUNT} public endpoints, one versioned namespace. Each module keeps its own upstream contract and is documented in the same OpenAPI document.`}
					eyebrow="API surface"
					id="services-heading"
					title="Everything the API exposes, listed honestly."
				/>

				<div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
					{SERVICES.map((service) => {
						const hidden = service.routes.length - VISIBLE_ROUTES;
						return (
							<Card
								className="flex h-full flex-col gap-0 lg:first:col-span-2"
								key={service.key}
								variant="secondary"
							>
								<Card.Header>
									<div className="flex items-center justify-between gap-3">
										<span className="font-mono text-[11px] text-muted">
											{service.index}
										</span>
										<Chip size="sm" variant="tertiary">
											{service.upstream}
										</Chip>
									</div>
									<Card.Title className="mt-3">
										{service.name}
									</Card.Title>
									<Card.Description>
										{service.description}
									</Card.Description>
								</Card.Header>
								<Card.Content className="mt-4 flex flex-col gap-3">
									<span className="font-mono text-[11px] text-accent">
										{service.modulePath}
									</span>
									<div className="flex flex-wrap gap-1.5">
										{service.routes
											.slice(0, VISIBLE_ROUTES)
											.map((route) => (
												<Chip
													key={route}
													size="sm"
													variant="soft"
												>
													<span className="font-mono text-[11px]">
														{route}
													</span>
												</Chip>
											))}
										{hidden > 0 ? (
											<Chip size="sm" variant="tertiary">
												<span className="font-mono text-[11px]">
													+{hidden} more
												</span>
											</Chip>
										) : null}
									</div>
								</Card.Content>
							</Card>
						);
					})}
				</div>
			</div>
		</section>
	);
}
