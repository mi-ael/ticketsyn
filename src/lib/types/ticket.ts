export type TicketStatus = 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Ticket {
	id: string;
	subject: string;
	description: string;
	status: TicketStatus;
	priority: TicketPriority;
	requester: {
		name: string;
		email: string;
	};
	assignee?: {
		name: string;
		email: string;
	};
	createdAt: Date;
	updatedAt: Date;
	tags?: string[];
}
