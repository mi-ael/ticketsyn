import type { Ticket } from '$lib/types/ticket';

export const dummyTickets: Ticket[] = [
	{
		id: 'TCK-001',
		subject: 'Email notifications not working',
		description: 'Users are not receiving email notifications for new ticket assignments.',
		status: 'open',
		priority: 'high',
		requester: {
			name: 'Alice Johnson',
			email: 'alice.johnson@example.com'
		},
		assignee: {
			name: 'John Smith',
			email: 'john.smith@company.com'
		},
		createdAt: new Date('2025-12-20T09:30:00'),
		updatedAt: new Date('2025-12-20T09:30:00'),
		tags: ['email', 'notifications', 'bug']
	},
	{
		id: 'TCK-002',
		subject: 'Feature request: Dark mode support',
		description: 'Would love to have a dark mode option for the application interface.',
		status: 'in_progress',
		priority: 'medium',
		requester: {
			name: 'Bob Williams',
			email: 'bob.williams@example.com'
		},
		assignee: {
			name: 'Sarah Lee',
			email: 'sarah.lee@company.com'
		},
		createdAt: new Date('2025-12-19T14:15:00'),
		updatedAt: new Date('2025-12-22T10:20:00'),
		tags: ['feature', 'ui', 'enhancement']
	},
	{
		id: 'TCK-003',
		subject: 'Cannot upload attachments larger than 5MB',
		description: 'Getting an error when trying to upload files larger than 5MB to tickets.',
		status: 'pending',
		priority: 'medium',
		requester: {
			name: 'Carol Martinez',
			email: 'carol.martinez@example.com'
		},
		createdAt: new Date('2025-12-21T11:45:00'),
		updatedAt: new Date('2025-12-21T16:30:00'),
		tags: ['upload', 'attachments', 'bug']
	},
	{
		id: 'TCK-004',
		subject: 'System performance degradation',
		description:
			'The system has been running slowly over the past few days, especially during peak hours.',
		status: 'open',
		priority: 'urgent',
		requester: {
			name: 'David Chen',
			email: 'david.chen@example.com'
		},
		assignee: {
			name: 'Mike Brown',
			email: 'mike.brown@company.com'
		},
		createdAt: new Date('2025-12-23T08:00:00'),
		updatedAt: new Date('2025-12-23T08:00:00'),
		tags: ['performance', 'critical', 'infrastructure']
	},
	{
		id: 'TCK-005',
		subject: 'Password reset link expired',
		description:
			'The password reset link in the email expires too quickly. Can we extend it to 24 hours?',
		status: 'resolved',
		priority: 'low',
		requester: {
			name: 'Emma Davis',
			email: 'emma.davis@example.com'
		},
		assignee: {
			name: 'John Smith',
			email: 'john.smith@company.com'
		},
		createdAt: new Date('2025-12-15T13:20:00'),
		updatedAt: new Date('2025-12-18T15:45:00'),
		tags: ['authentication', 'security', 'enhancement']
	},
	{
		id: 'TCK-006',
		subject: 'Mobile app crashes on Android 14',
		description: 'The mobile application crashes immediately after launch on Android 14 devices.',
		status: 'in_progress',
		priority: 'urgent',
		requester: {
			name: 'Frank Wilson',
			email: 'frank.wilson@example.com'
		},
		assignee: {
			name: 'Sarah Lee',
			email: 'sarah.lee@company.com'
		},
		createdAt: new Date('2025-12-22T10:30:00'),
		updatedAt: new Date('2025-12-24T09:15:00'),
		tags: ['mobile', 'android', 'crash', 'bug']
	},
	{
		id: 'TCK-007',
		subject: 'Integration with Slack',
		description: 'Need to integrate the ticket system with Slack for real-time notifications.',
		status: 'open',
		priority: 'low',
		requester: {
			name: 'Grace Kim',
			email: 'grace.kim@example.com'
		},
		createdAt: new Date('2025-12-18T16:00:00'),
		updatedAt: new Date('2025-12-18T16:00:00'),
		tags: ['integration', 'slack', 'feature']
	},
	{
		id: 'TCK-008',
		subject: 'Data export to CSV not working',
		description:
			'When attempting to export ticket data to CSV, the download fails with a 500 error.',
		status: 'closed',
		priority: 'medium',
		requester: {
			name: 'Henry Taylor',
			email: 'henry.taylor@example.com'
		},
		assignee: {
			name: 'Mike Brown',
			email: 'mike.brown@company.com'
		},
		createdAt: new Date('2025-12-10T12:00:00'),
		updatedAt: new Date('2025-12-14T14:30:00'),
		tags: ['export', 'csv', 'bug', 'fixed']
	},
	{
		id: 'TCK-009',
		subject: 'User permissions not saving correctly',
		description: 'Changes to user permissions are not being saved properly in the admin panel.',
		status: 'open',
		priority: 'high',
		requester: {
			name: 'Isabella Lopez',
			email: 'isabella.lopez@example.com'
		},
		assignee: {
			name: 'John Smith',
			email: 'john.smith@company.com'
		},
		createdAt: new Date('2025-12-24T07:45:00'),
		updatedAt: new Date('2025-12-24T07:45:00'),
		tags: ['permissions', 'admin', 'bug']
	},
	{
		id: 'TCK-010',
		subject: 'Add multi-language support',
		description:
			'Request to add support for multiple languages including Spanish, French, and German.',
		status: 'pending',
		priority: 'low',
		requester: {
			name: 'Jack Anderson',
			email: 'jack.anderson@example.com'
		},
		createdAt: new Date('2025-12-17T09:00:00'),
		updatedAt: new Date('2025-12-20T11:30:00'),
		tags: ['i18n', 'localization', 'feature']
	}
];
