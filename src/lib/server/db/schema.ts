import { pgTable, text, timestamp, pgEnum, uuid } from 'drizzle-orm/pg-core';

export const ticketStatusEnum = pgEnum('ticket_status', [
	'open',
	'in_progress',
	'pending',
	'resolved',
	'closed'
]);

export const ticketPriorityEnum = pgEnum('ticket_priority', ['low', 'medium', 'high', 'urgent']);

export const users = pgTable('users', {
	id: uuid('id').primaryKey().defaultRandom(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull()
});

export const tickets = pgTable('tickets', {
	id: uuid('id').primaryKey().defaultRandom(),
	subject: text('subject').notNull(),
	description: text('description').notNull(),
	status: ticketStatusEnum('status').notNull().default('open'),
	priority: ticketPriorityEnum('priority').notNull().default('medium'),
	requesterId: uuid('requester_id')
		.notNull()
		.references(() => users.id),
	assigneeId: uuid('assignee_id').references(() => users.id),
	tags: text('tags').array(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull()
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Ticket = typeof tickets.$inferSelect;
export type NewTicket = typeof tickets.$inferInsert;
