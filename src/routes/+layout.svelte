<script>
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
</script>

<div class="flex h-screen flex-col bg-gray-50 dark:bg-gray-900">
	<Header />
	<div class="flex flex-1 overflow-hidden">
		<Sidebar />
		<main class="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
			<slot />
		</main>
	</div>
</div>
