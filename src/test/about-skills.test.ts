import { describe, expect, it } from 'vitest';
import { projectsForSkill } from '@/components/portfolio/about-data';

describe('About skill project evidence', () => {
  it.each(['Figma','UI/UX Design','AI Workflows','HTML/CSS','JavaScript'])('links %s only to documented projects', name => {
    expect(projectsForSkill(name).map(project => project.id)).toEqual(['learnly','ira','aurea','nira']);
  });
  it('limits product design links to the two product case studies', () => {
    expect(projectsForSkill('Product Design').map(project => project.id)).toEqual(['learnly','ira']);
  });
  it('links React only to owner-confirmed Learnly', () => {
    expect(projectsForSkill('React').map(project => project.id)).toEqual(['learnly']);
  });
  it.each(['Automation Testing'])('does not invent project use of %s', name => {
    expect(projectsForSkill(name)).toEqual([]);
  });
});
