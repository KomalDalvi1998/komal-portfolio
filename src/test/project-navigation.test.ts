import { describe, it, expect } from 'vitest';
import { getAdjacentProjects } from '@/components/portfolio/projects';

describe('Circular case-study navigation in the approved project order', () => {
  it.each([
    ['learnly', 'nira', 'ira'],
    ['ira', 'learnly', 'aurea'],
    ['aurea', 'ira', 'nira'],
    ['nira', 'aurea', 'learnly'],
  ])('%s links to previous %s and next %s', (id, previous, next) => {
    const adjacent = getAdjacentProjects(id);
    expect(adjacent.previous.id).toBe(previous);
    expect(adjacent.next.id).toBe(next);
  });
});
