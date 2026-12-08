import { expect, it } from 'vitest';
import { displacedProject, editableProjects, freeProject } from '../src/app/project-access';
const projects = ['A', 'B'].map((id, i) => ({ id, updatedAt: new Date(i).toISOString(), name: id, templateId: '' }));
it('respects explicit selection and falls back to latest after removal', () => {
  expect(freeProject(projects, 'A')).toBe('A');
  expect(freeProject(projects, null)).toBe('B');
  expect(freeProject(projects, 'deleted')).toBe('B');
  expect(freeProject([], 'deleted')).toBeNull();
});

const many = Array.from({ length: 10 }, (_, i) => ({ id: 'P' + i, updatedAt: new Date(i * 1000).toISOString(), name: 'P' + i, templateId: '' }));
it('within the limit every project is editable', () => {
  expect(editableProjects(many, 25, []).size).toBe(10);
  expect(editableProjects(many, Infinity, []).size).toBe(10);
});
it('over the limit (Pro 7 after a downgrade from Studio): the 7 most recent by default, the user can swap one in', () => {
  expect([...editableProjects(many, 7, [])].sort()).toEqual(['P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9']);
  const chosen = editableProjects(many, 7, ['P0']);
  expect(chosen.has('P0')).toBe(true);
  expect(chosen.size).toBe(7);
  expect(displacedProject(many, 7, [], 'P0')).toBe('P3');
  expect(displacedProject(many, 7, [], 'P9')).toBeNull();
  // Explicit choices survive later edits of other projects; deleted ids are ignored.
  expect(editableProjects(many, 2, ['P1', 'gone', 'P0'])).toEqual(new Set(['P1', 'P0']));
});
