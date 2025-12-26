<script lang="ts">
	import type { Ticket, TicketStatus, TicketPriority } from '$lib/types/ticket';

	interface Props {
		tickets: Ticket[];
	}

	let { tickets }: Props = $props();

	const statusColors: Record<TicketStatus, string> = {
		open: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
		in_progress: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
		pending: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
		resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
		closed: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
	};

	const priorityColors: Record<TicketPriority, string> = {
		low: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
		medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
		high: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
		urgent: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
	};

	function formatDate(date: Date): string {
		return new Intl.DateTimeFormat('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}).format(date);
	}

	function formatStatus(status: TicketStatus): string {
		return status
			.split('_')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ');
	}
</script>

<div class="container mx-auto px-4 py-8">
	<div class="mb-6">
		<h1 class="text-3xl font-bold text-gray-900 dark:text-white">Tickets</h1>
		<p class="mt-2 text-gray-600 dark:text-gray-400">
			Manage and track all support tickets in one place
		</p>
	</div>

	<div
		class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow dark:border-gray-700 dark:bg-gray-800"
	>
		<div class="overflow-x-auto">
			<table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
				<thead class="bg-gray-50 dark:bg-gray-900">
					<tr>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							ID
						</th>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							Subject
						</th>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							Requester
						</th>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							Status
						</th>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							Priority
						</th>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							Assignee
						</th>
						<th
							class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
						>
							Updated
						</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
					{#each tickets as ticket (ticket.id)}
						<tr class="cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-700">
							<td
								class="px-6 py-4 text-sm font-medium whitespace-nowrap text-gray-900 dark:text-white"
							>
								{ticket.id}
							</td>
							<td class="px-6 py-4">
								<div class="text-sm font-medium text-gray-900 dark:text-white">
									{ticket.subject}
								</div>
								<div class="line-clamp-1 text-sm text-gray-500 dark:text-gray-400">
									{ticket.description}
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<div class="text-sm font-medium text-gray-900 dark:text-white">
									{ticket.requester.name}
								</div>
								<div class="text-sm text-gray-500 dark:text-gray-400">
									{ticket.requester.email}
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<span
									class="inline-flex rounded-full px-2 py-1 text-xs font-semibold {statusColors[
										ticket.status
									]}"
								>
									{formatStatus(ticket.status)}
								</span>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<span
									class="inline-flex rounded-full px-2 py-1 text-xs font-semibold {priorityColors[
										ticket.priority
									]}"
								>
									{ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
								</span>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								{#if ticket.assignee}
									<div class="text-sm font-medium text-gray-900 dark:text-white">
										{ticket.assignee.name}
									</div>
									<div class="text-sm text-gray-500 dark:text-gray-400">
										{ticket.assignee.email}
									</div>
								{:else}
									<span class="text-sm text-gray-400 dark:text-gray-500">Unassigned</span>
								{/if}
							</td>
							<td class="px-6 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
								{formatDate(ticket.updatedAt)}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	<div class="mt-4 flex items-center justify-between">
		<div class="text-sm text-gray-700 dark:text-gray-300">
			Showing <span class="font-medium">{tickets.length}</span> ticket{tickets.length !== 1
				? 's'
				: ''}
		</div>
	</div>
</div>
