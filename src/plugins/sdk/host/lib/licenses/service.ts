export async function getLicenseEntitlements() {
	return {
		plan: "team" as const,
		canCustomizeBranding: true,
		canManageAccounts: true,
		canShareMailboxes: true,
		accountSeatLimit: null,
		canForwardEmail: true,
	};
}
