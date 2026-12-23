import type { CreatedIssue } from '../types/issue';

export const seedIssues: CreatedIssue[] = [
  {
    id: 'issue-1',
    type: 'bug',
    values: {
      summary: 'Login button is not working',
      priority: 'high',
      description: 'Clicking Login on the sign-in page does nothing.',
      environment: 'production',
      assignee: 'alex-rivera',
    },
  },
  {
    id: 'issue-2',
    type: 'task',
    values: {
      summary: 'Update the onboarding checklist',
      priority: 'medium',
      description: 'Refresh the first-week tasks for new teammates.',
      assignee: 'sam-patel',
    },
  },
  {
    id: 'issue-3',
    type: 'story',
    values: {
      summary: 'As a user, I can reset my password',
      priority: 'medium',
      description: 'Users should recover access without contacting support.',
      acceptanceCriteria: 'Reset email arrives and the new password works.',
      assignee: 'jordan-lee',
    },
  },
];
