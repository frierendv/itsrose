"use client";

import { Button } from "@heroui/react";
import { cn } from "@itsrose/react/core";
import { useCallback, useState } from "react";

type CodeBlockProps = {
	code: string;
	label: string;
	className?: string;
};

/**
 * Terminal-style code panel with a copy action. Client-only because of the
 * clipboard interaction; the code itself is static and truth-sourced from
 * `config/landing.ts`.
 */
export function CodeBlock({ code, label, className }: CodeBlockProps) {
	const [copied, setCopied] = useState(false);

	const copy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1500);
		} catch {
			// Clipboard access can be denied; the code stays selectable.
		}
	}, [code]);

	return (
		<div
			className={cn(
				"overflow-hidden rounded-[var(--radius)] border border-border bg-surface",
				className
			)}
		>
			<div className="flex items-center justify-between gap-3 border-border/70 border-b px-3 py-2">
				<span className="font-mono text-[11px] text-muted uppercase tracking-wider">
					{label}
				</span>
				<Button onPress={copy} size="sm" variant="ghost">
					{copied ? "Copied" : "Copy"}
				</Button>
			</div>
			<pre className="overflow-x-auto p-4 font-mono text-[12.5px] text-foreground leading-relaxed">
				<code>{code}</code>
			</pre>
		</div>
	);
}
