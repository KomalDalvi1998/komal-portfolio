import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { projects, portraitUrl, approachUrl, botanicalUrl, beyondUrl } from '@/components/portfolio/projects';
import manifest from '../../public/images/manifest.json';

describe('Portable original portfolio images', () => {
  it.each(manifest)('includes the unchanged original $file', (asset) => {
    const bytes = readFileSync(resolve('public/images', asset.file));
    expect(bytes.length).toBe(asset.bytes);
    expect(bytes.subarray(0, 4).toString()).toBe('RIFF');
    expect(bytes.subarray(8, 12).toString()).toBe('WEBP');
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(asset.sha256);
  });
  it('uses local paths for every portrait, cover, screen and decorative image', () => {
    const urls = [portraitUrl, approachUrl, botanicalUrl, beyondUrl, ...projects.flatMap(p => [p.preview, ...p.screens])];
    expect(new Set(urls).size).toBe(24);
    expect([...new Set(urls)].sort()).toEqual(manifest.filter(a => a.used).map(a => `/images/${a.file}`).sort());
    for (const url of urls) {
      expect(url).toMatch(/^\/images\/[\w-]+\.webp$/);
      expect(readFileSync(resolve('public', url.slice(1))).length).toBeGreaterThan(0);
    }
  });
});
