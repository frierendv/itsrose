import { PLANS } from "@/config/landing";
import { dashboardLinks } from "@/config/site";
import { Card } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { cn } from "@itsrose/react/core";
import NextLink from "next/link";
import { SectionHeader } from "./section-header";

/**
 * Pricing mirrors `packages/auth/billing/src/domain/constants.ts` exactly:
 * four IDR plans, per-minute limits and monthly request quotas.
 */
export function PricingSection() {
	return (
		<section
			aria-labelledby="pricing-heading"
			className="border-border/60 border-b"
			id="pricing"
		>
			<div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
				<SectionHeader
					description="Four plans, billed monthly in Indonesian Rupiah. Each plan sets a per-minute rate limit and a monthly request quota; there is no separate credit system."
					eyebrow="Pricing"
					id="pricing-heading"
					title="Request quotas, not credits."
				/>

				<div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{PLANS.map((plan) => (
						<Card
							className={cn(
								"flex h-full flex-col",
								plan.highlighted &&
									"border-accent/60 bg-surface-secondary"
							)}
							key={plan.id}
							variant="default"
						>
							<Card.Header>
								<Card.Title>{plan.name}</Card.Title>
								<Card.Description>
									{plan.description}
								</Card.Description>
							</Card.Header>

							<Card.Content className="flex flex-1 flex-col gap-4">
								<div>
									<div className="font-bold text-2xl text-foreground tracking-tight">
										{plan.price}
									</div>
									<div className="text-muted text-xs">
										{plan.period}
									</div>
								</div>

								<dl className="flex flex-col gap-1.5 border-border/60 border-t pt-3 font-mono text-[11px] uppercase tracking-wide">
									<div className="flex items-baseline justify-between gap-3">
										<dt className="text-muted">Rate</dt>
										<dd className="text-foreground">
											{plan.rpm}
										</dd>
									</div>
									<div className="flex items-baseline justify-between gap-3">
										<dt className="text-muted">Quota</dt>
										<dd className="text-right text-foreground">
											{plan.quota}
										</dd>
									</div>
								</dl>

								<ul className="flex flex-col gap-1.5 border-border/60 border-t pt-3 text-muted text-sm">
									{plan.features.map((feature) => (
										<li
											className="flex gap-2"
											key={feature}
										>
											<span
												aria-hidden="true"
												className="text-accent"
											>
												—
											</span>
											{feature}
										</li>
									))}
								</ul>
							</Card.Content>

							<Card.Footer className="pt-4">
								<NextLink
									className={cn(
										"w-full justify-center",
										buttonVariants({
											size: "md",
											variant: plan.highlighted
												? "primary"
												: "outline",
										})
									)}
									href={dashboardLinks.signUp}
								>
									{plan.id === "free"
										? "Start free"
										: `Choose ${plan.name}`}
								</NextLink>
							</Card.Footer>
						</Card>
					))}
				</div>

				<p className="mt-6 max-w-3xl text-muted text-xs leading-relaxed">
					Plan amounts, per-minute limits, monthly quotas, request log
					retention and support levels are defined in the billing plan
					catalogue. Invoices and subscription changes happen in the
					dashboard.
				</p>
			</div>
		</section>
	);
}
