export const paths = {
  home: '/',
  issues: '/issues',
  createIssue: '/issues/new',
  issue: (issueId: string) => `/issues/${issueId}`,
  offline: '/offline',
} as const;
