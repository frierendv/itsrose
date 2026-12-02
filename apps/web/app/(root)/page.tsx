import { CtaSection } from "@/components/landing/cta-section";
import { DeveloperSection } from "@/components/landing/developer-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FooterSection } from "@/components/landing/footer-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { ServicesSection } from "@/components/landing/services-section";

/**
 * Landing page composition. Each section is truth-sourced from
 * `config/landing.ts`; there is no metrics, testimonial or latency block
 * because this repository has no telemetry to back one.
 */
export default function Home() {
	return (
		<div className="relative flex w-full flex-col">
			<HeroSection />
			<ServicesSection />
			<DeveloperSection />
			<PricingSection />
			<FaqSection />
			<CtaSection />
			<FooterSection />
		</div>
	);
}
