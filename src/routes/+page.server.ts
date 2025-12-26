import { getAllTickets } from '$lib/server/db/queries.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const tickets = await getAllTickets();

	return {
		tickets
	};
};
