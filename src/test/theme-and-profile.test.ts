import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { applyTheme, getAppliedTheme, themeInitScript, THEME_STORAGE_KEY } from '@/lib/theme';
import { profile } from '@/data/profile';

function mockSystemTheme(dark: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: query.includes('prefers-color-scheme: dark') ? dark : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
}

describe('Theme handling', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.style.colorScheme = '';
  });
  afterEach(() => localStorage.clear());

  it('follows the system preference on the first visit', () => {
    mockSystemTheme(true);
    new Function(themeInitScript)();
    expect(getAppliedTheme()).toBe('dark');
    mockSystemTheme(false);
    document.documentElement.className = '';
    new Function(themeInitScript)();
    expect(getAppliedTheme()).toBe('light');
  });

  it('prefers the saved theme over the system preference', () => {
    mockSystemTheme(true);
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    new Function(themeInitScript)();
    expect(getAppliedTheme()).toBe('light');
  });

  it('saves the visitor’s choice only when asked to persist', () => {
    mockSystemTheme(false);
    applyTheme('dark', { animate: false });
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    applyTheme('dark', { persist: true, animate: false });
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });
});

describe('Profile photo configuration', () => {
  it('provides a source, alt text, and a portrait aspect ratio', () => {
    expect(profile.photo.src).toMatch(/^\/images\//);
    expect(profile.photo.alt.length).toBeGreaterThan(10);
    expect(profile.photo.height).toBeGreaterThan(profile.photo.width);
  });
});
