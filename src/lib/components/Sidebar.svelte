<script lang="ts">
	import { page } from '$app/state';

	$effect(() => {
		console.log('Current path:', page.url.pathname);
	});

	interface NavItem {
		name: string;
		href: string;
		icon: string;
	}

	const navigation: NavItem[] = [
		{ name: 'Tickets', href: '/', icon: 'ticket' },
		{ name: 'Inbox', href: '/inbox', icon: 'inbox' },
		{ name: 'Sent', href: '/sent', icon: 'send' },
		{ name: 'Drafts', href: '/drafts', icon: 'draft' },
		{ name: 'Archive', href: '/archive', icon: 'archive' }
	];

	const secondaryNavigation: NavItem[] = [
		{ name: 'Settings', href: '/settings', icon: 'settings' },
		{ name: 'Help', href: '/help', icon: 'help' }
	];

	function getIcon(iconName: string): string {
		const icons: Record<string, string> = {
			ticket:
				'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z',
			inbox:
				'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
			send: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
			draft:
				'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
			archive: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4',
			settings:
				'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
			help: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
		};
		return icons[iconName] || '';
	}
</script>

<aside
	class="flex w-64 flex-col border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
>
	<nav class="flex-1 space-y-1 px-3 py-4">
		<div class="space-y-1">
			{#each navigation as item (item.href)}
				<a
					href={item.href}
					class="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors {page
						.url.pathname === item.href
						? 'bg-blue-50 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
						: 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'}"
					data-sveltekit-preload-data
				>
					<svg
						class="h-5 w-5"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d={getIcon(item.icon)}
						></path>
					</svg>
					{item.name}
				</a>
			{/each}
		</div>

		<div class="border-t border-gray-200 pt-4 dark:border-gray-700">
			{#each secondaryNavigation as item (item.href)}
				<a
					href={item.href}
					class="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors {page
						.url.pathname === item.href
						? 'bg-blue-50 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
						: 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'}"
					data-sveltekit-preload-data
				>
					<svg
						class="h-5 w-5"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d={getIcon(item.icon)}
						></path>
					</svg>
					{item.name}
				</a>
			{/each}
		</div>
	</nav>
</aside>
