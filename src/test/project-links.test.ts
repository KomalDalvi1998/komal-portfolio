import { describe, expect, it } from 'vitest';
import { projects } from '@/components/portfolio/projects';

describe('Owner-supplied recruiter project links', () => {
  it.each([
    ['learnly', 'https://learnly-learning-companion-demo.vercel.app/', 'https://github.com/KomalDalvi1998/learnly-learning-companion-demo'],
    ['ira', 'https://ira-nourish-plan-demo.vercel.app/', 'https://github.com/KomalDalvi1998/ira-nourish-plan-demo'],
    ['aurea', 'https://studio-aurea-ten.vercel.app/', 'https://github.com/KomalDalvi1998/studio-aurea'],
    ['nira', 'https://nira-botanics.vercel.app/', 'https://github.com/KomalDalvi1998/nira-botanics'],
  ])('keeps the exact live website and repository for %s', (id, liveUrl, githubUrl) => {
    const project = projects.find(project => project.id === id);
    expect(project?.liveUrl).toBe(liveUrl);
    expect(project?.githubUrl).toBe(githubUrl);
  });
});