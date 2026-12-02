import { AUTH_HEADER, ERROR_RESPONSE } from "@/config/landing";
import { Card, Chip } from "@heroui/react";
import { CodeBlock } from "./code-block";
import { SectionHeader } from "./section-header";

const CONVENTIONS = [
	{
		title: "One envelope, success or failure",
		body: "Every response has the same six fields: ok, code, message, data, errors and meta. Client code branches on ok instead of sniffing payload shapes.",
		meta: "SuccessSchema · FailureSchema",
	},
	{
		title: "Bearer keys, created in the dashboard",
		body: "Keys are issued per account from the ItsRose dashboard and sent as a standard bearer token. Request logs and usage live next to the key.",
		meta: AUTH_HEADER,
	},
	{
		title: "Schema-first, not reverse-engineered",
		body: "The OpenAPI 3.0 document is generated from the route schemas with fastify-zod-openapi, and the interactive reference renders that exact document.",
		meta: "/openapi.json · /api-reference",
	},
	{
		title: "Versioned paths, plan-level limits",
		body: "The public surface is mounted under /v1. Rate limiting is enforced per minute and per plan, independently from the monthly request quota.",
		meta: "/v1 · 10–1.000 RPM",
	},
] as const;

/**
 * Integration conventions. There is no SDK and no Python client in this
 * repository, so the cards talk about HTTP, keys and the envelope only.
 */
export function DeveloperSection() {
	return (
		<section
			aria-labelledby="developers-heading"
			className="border-border/60 border-b"
			id="developers"
		>
			<div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
				<SectionHeader
					description="No SDK to install: the contract is HTTP and the contract is published. These are the parts you can rely on when integrating."
					eyebrow="Integration model"
					id="developers-heading"
					title="Predictable by design, not by documentation."
				/>

				<div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
						{CONVENTIONS.map((item) => (
							<Card key={item.title} variant="default">
								<Card.Header>
									<Card.Title>{item.title}</Card.Title>
									<Card.Description>
										{item.body}
									</Card.Description>
								</Card.Header>
								<Card.Content className="mt-3">
									<Chip size="sm" variant="soft">
										<span className="font-mono text-[11px]">
											{item.meta}
										</span>
									</Chip>
								</Card.Content>
							</Card>
						))}
					</div>

					<Card
						className="flex flex-col lg:col-span-5"
						variant="secondary"
					>
						<Card.Header>
							<Card.Title>Failures look like this</Card.Title>
							<Card.Description>
								Errors are not HTML pages or free-form strings.
								The failure envelope is stable and typed, with
								4XX and 5XX responses referencing the same
								schema.
							</Card.Description>
						</Card.Header>
						<Card.Content className="mt-4">
							<CodeBlock
								code={ERROR_RESPONSE}
								label="Failure response"
							/>
						</Card.Content>
					</Card>
				</div>
			</div>
		</section>
	);
}
