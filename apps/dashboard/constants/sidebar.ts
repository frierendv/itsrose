import { config } from "@/config/site";
import { ADMIN_ROUTES } from "@/features/admin/routes";
import { ASSETS_ROUTE } from "@/features/assets/constants";
import { SPEECH_ROUTE } from "@/features/speech/constants";
import type { SidebarItem } from "@/types/sidebar";
import {
	Archive,
	ArrowRotateRight,
	CreditCard,
	FileDollar,
	Folders,
	FolderTree,
	Gear,
	House,
	LayersVertical,
	Microphone,
	PersonGear,
	Persons,
	Sack,
	Shield,
	ShieldExclamation,
	Speedometer,
	Vault,
	Wallet,
} from "@gravity-ui/icons";

/*

 ------------- Constants -------------

*/

export const DEFAULT_SIDEBAR_ITEMS = {
	title: "Dashboard",
	url: "/",
	icon: House,
} satisfies SidebarItem;

export const USER_SETTINGS_SIDEBAR_ITEMS = {
	title: "Settings",
	url: "/account",
	icon: Gear,
	items: [
		{
			title: "Account",
			url: "/account",
			icon: PersonGear,
		},
		{
			title: "Security",
			url: "/account/security",
			icon: ShieldExclamation,
		},
		{
			title: "Billing",
			url: "/account/billing",
			icon: Wallet,
			items: [
				{
					title: "Subscription",
					url: "/account/billing",
					icon: CreditCard,
				},
				{
					title: "Invoices",
					url: "/account/billing/invoices",
					icon: FileDollar,
				},
			],
		},
	],
} satisfies SidebarItem;

export const USER_SPEECH_SIDEBAR_ITEMS = {
	title: "Speech",
	url: SPEECH_ROUTE,
	icon: Microphone,
} satisfies SidebarItem;

export const USER_ASSETS_SIDEBAR_ITEMS = {
	title: "Assets",
	url: ASSETS_ROUTE,
	icon: Folders,
} satisfies SidebarItem;

export const USER_LOGS_SIDEBAR_ITEMS = {
	title: "Logs",
	icon: Archive,
	url: "/logs",
	items: [
		{
			title: "Activity",
			url: "/logs/activity",
		},
	],
} satisfies SidebarItem;

/**
 * External URL of the web API reference. `config.WEB_BASE_URL` is narrowed to
 * an absolute origin in `config/site.ts`, so appending the path keeps the URL
 * absolute; the assertion restates that for the `SidebarItem` URL union.
 */
const API_REFERENCE_URL = `${config.WEB_BASE_URL}/api-reference` as
	`https://${string}` | `http://${string}`;

export const EXTERNAL_RESOURCE = {
	title: "Resources",
	url: API_REFERENCE_URL,
	icon: FolderTree,
	isExternal: true,
	items: [
		{
			title: "API Reference",
			url: API_REFERENCE_URL,
			isExternal: true,
		},
	],
} satisfies SidebarItem;

export const ADMIN_SIDEBAR_ITEMS = {
	title: "Administrator",
	url: "/admin",
	icon: Shield,
	items: [
		{
			title: "Command Center",
			url: ADMIN_ROUTES.commandCenter,
			icon: Shield,
		},
		{
			title: "Usage",
			url: "/admin/usage",
			icon: Speedometer,
			items: [
				{
					title: "Rates",
					url: ADMIN_ROUTES.usageRates,
					icon: FileDollar,
				},
				{
					title: "Settlements",
					url: ADMIN_ROUTES.usageSettlements,
					icon: Vault,
				},
				{
					title: "Operations",
					url: ADMIN_ROUTES.usageOperations,
					icon: ArrowRotateRight,
				},
			],
		},
		{
			title: "Billing",
			url: "/admin/billing",
			icon: CreditCard,
			items: [
				{
					title: "Plans",
					url: ADMIN_ROUTES.billingPlans,
					icon: LayersVertical,
				},
				{
					title: "Subscriptions",
					url: ADMIN_ROUTES.billingSubscriptions,
					icon: CreditCard,
				},
				{
					title: "Invoices",
					url: ADMIN_ROUTES.billingInvoices,
					icon: Sack,
				},
				{
					title: "Events",
					url: ADMIN_ROUTES.billingEvents,
					icon: Vault,
				},
			],
		},
		{
			title: "Access",
			url: "/admin/access",
			icon: Persons,
			items: [
				{
					title: "Users",
					url: ADMIN_ROUTES.accessUsers,
					icon: PersonGear,
				},
			],
		},
	],
} satisfies SidebarItem;
