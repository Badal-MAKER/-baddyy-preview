import { expect, it } from 'vitest';
import { freeProject } from '../src/app/project-access';
const projects = ['A', 'B'].map((id, i) => ({ id, updatedAt: new Date(i).toISOString(), name: id, templateId: '' }));
it('respects explicit selection and falls back to latest after removal', () => {
  expect(freeProject(projects, 'A')).toBe('A');
  expect(freeProject(projects, null)).toBe('B');
  expect(freeProject(projects, 'deleted')).toBe('B');
  expect(freeProject([], 'deleted')).toBeNull();
});
