<script lang="ts">
	import TicketOverview from '$lib/components/TicketOverview.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<TicketOverview tickets={data.tickets} />
