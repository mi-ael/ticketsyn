import { createUser, createTicket } from './queries';

async function seed() {
	console.log('Seeding database...');

	// Create users
	const requester = await createUser({
		name: 'John Doe',
		email: 'john@example.com'
	});

	const assignee = await createUser({
		name: 'Jane Smith',
		email: 'jane@example.com'
	});

	console.log('Created users:', { requester, assignee });

	// Create sample tickets
	const ticket1 = await createTicket({
		subject: 'Login page not working',
		description: 'Users are unable to log in to the application',
		status: 'open',
		priority: 'urgent',
		requesterId: requester.id,
		assigneeId: assignee.id,
		tags: ['bug', 'authentication']
	});

	const ticket2 = await createTicket({
		subject: 'Add dark mode support',
		description: 'Request to add dark mode to the application',
		status: 'in_progress',
		priority: 'medium',
		requesterId: requester.id,
		assigneeId: assignee.id,
		tags: ['feature', 'ui']
	});

	const ticket3 = await createTicket({
		subject: 'Database backup failing',
		description: 'Automated database backups are failing since last week',
		status: 'pending',
		priority: 'high',
		requesterId: requester.id,
		tags: ['infrastructure', 'database']
	});

	console.log('Created tickets:', { ticket1, ticket2, ticket3 });
	console.log('Seeding complete!');
}

seed().catch(console.error);
