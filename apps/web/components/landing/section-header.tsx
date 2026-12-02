import { Chip } from "@heroui/react";

type SectionHeaderProps = {
	eyebrow: string;
	title: string;
	description?: string;
	/** Section anchor id used by the navbar. */
	id?: string;
};

/**
 * Shared section heading so every landing block uses the same rhythm.
 */
export function SectionHeader({
	eyebrow,
	title,
	description,
	id,
}: SectionHeaderProps) {
	return (
		<div className="flex flex-col items-start gap-4">
			<Chip color="accent" size="sm" variant="soft">
				{eyebrow}
			</Chip>
			<h2
				className="max-w-3xl font-bold text-3xl text-foreground tracking-tight sm:text-4xl"
				id={id}
			>
				{title}
			</h2>
			{description ? (
				<p className="max-w-2xl text-base text-muted leading-relaxed">
					{description}
				</p>
			) : null}
		</div>
	);
}
