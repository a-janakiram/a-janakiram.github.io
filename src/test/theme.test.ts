import { describe, expect, it } from 'vitest';
import { resolveTheme } from '@/lib/theme';

describe('portfolio theme preference', () => {
  it('uses a saved light theme even when the system prefers dark', () => {
    expect(resolveTheme('light', 'dark')).toBe('light');
  });

  it('uses a saved dark theme even when the system prefers light', () => {
    expect(resolveTheme('dark', 'light')).toBe('dark');
  });

  it('follows the system preference when there is no saved theme', () => {
    expect(resolveTheme(null, 'light')).toBe('light');
    expect(resolveTheme(null, 'dark')).toBe('dark');
  });

  it('ignores an invalid saved value and follows the system preference', () => {
    expect(resolveTheme('sepia', 'dark')).toBe('dark');
  });
});