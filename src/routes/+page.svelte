<script lang="ts">
	import TicketOverview from '$lib/components/TicketOverview.svelte';
	import { dummyTickets } from '$lib/data/dummyTickets';
</script>

<TicketOverview tickets={dummyTickets} />
