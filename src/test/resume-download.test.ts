import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Original resume static download', () => {
  it('ships the exact owner-supplied PDF, not an empty or substituted file', () => {
    const bytes = readFileSync('public/downloads/Komal_Ghadi_UI_UX_Resume.pdf');
    expect(bytes.length).toBe(1936981);
    expect(bytes.subarray(0, 8).toString()).toBe('%PDF-1.4');
    expect(bytes.subarray(-32).toString()).toContain('%%EOF');
    expect(createHash('sha256').update(bytes).digest('hex')).toBe('9bd38415f766506115fd0da42ae599f04a7e9f6b38ee65f88f5c3a6ebb933e66');
  });
});
