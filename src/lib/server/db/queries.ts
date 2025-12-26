import { eq, desc } from 'drizzle-orm';
import { db } from './index.js';
import { tickets, users, type NewTicket, type NewUser } from './schema.js';
import { alias } from 'drizzle-orm/pg-core';

// User queries
export async function createUser(data: NewUser) {
	const [user] = await db.insert(users).values(data).returning();
	return user;
}

export async function getUserByEmail(email: string) {
	const [user] = await db.select().from(users).where(eq(users.email, email));
	return user;
}

export async function getAllUsers() {
	return await db.select().from(users);
}

// Ticket queries
export async function createTicket(data: NewTicket) {
	const [ticket] = await db.insert(tickets).values(data).returning();
	return ticket;
}

export async function getTicketById(id: string) {
	const [ticket] = await db.select().from(tickets).where(eq(tickets.id, id));
	return ticket;
}

export async function getAllTickets() {
	const requester = alias(users, 'requester');
	const assignee = alias(users, 'assignee');

	const result = await db
		.select({
			ticket: tickets,
			requester: requester,
			assignee: assignee
		})
		.from(tickets)
		.leftJoin(requester, eq(tickets.requesterId, requester.id))
		.leftJoin(assignee, eq(tickets.assigneeId, assignee.id))
		.orderBy(desc(tickets.updatedAt));

	// Transform to match the expected format
	return result.map((row) => ({
		id: row.ticket.id,
		subject: row.ticket.subject,
		description: row.ticket.description,
		status: row.ticket.status,
		priority: row.ticket.priority,
		tags: row.ticket.tags ?? [],
		createdAt: row.ticket.createdAt,
		updatedAt: row.ticket.updatedAt,
		requester: row.requester
			? {
					name: row.requester.name,
					email: row.requester.email
				}
			: { name: 'Unknown', email: '' },
		assignee: row.assignee
			? {
					name: row.assignee.name,
					email: row.assignee.email
				}
			: undefined
	}));
}

export async function updateTicket(id: string, data: Partial<NewTicket>) {
	const [ticket] = await db
		.update(tickets)
		.set({ ...data, updatedAt: new Date() })
		.where(eq(tickets.id, id))
		.returning();
	return ticket;
}

export async function deleteTicket(id: string) {
	await db.delete(tickets).where(eq(tickets.id, id));
}
