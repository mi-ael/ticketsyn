<script lang="ts">
	let { user = { name: 'John Doe', email: 'john.doe@company.com' } } = $props();
</script>

<header class="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
	<div class="flex h-16 items-center justify-between px-6">
		<div class="flex items-center gap-3">
			<div class="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
				<span class="text-lg font-bold text-white">T</span>
			</div>
			<h1 class="text-xl font-semibold text-gray-900 dark:text-white">TicketSyn</h1>
		</div>

		<div class="flex items-center gap-4">
			<button
				class="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
				aria-label="Notifications"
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
						d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
					></path>
				</svg>
			</button>

			<div class="flex items-center gap-3">
				<div class="text-right">
					<div class="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
					<div class="text-xs text-gray-500 dark:text-gray-400">{user.email}</div>
				</div>
				<div
					class="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-medium text-white"
				>
					{user.name
						.split(' ')
						.map((n: string) => n[0])
						.join('')}
				</div>
			</div>
		</div>
	</div>
</header>
