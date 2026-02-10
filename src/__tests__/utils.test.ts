import { describe, it, expect } from 'vitest';
import { formatDate, truncate, priorityColor } from '../lib/utils';

describe('formatDate', () => {
  it('formats ISO date to readable format', () => {
    const result = formatDate('2026-01-15T10:30:00.000Z');
    expect(result).toContain('Jan');
    expect(result).toContain('15');
    expect(result).toContain('2026');
  });
});

describe('truncate', () => {
  it('returns short strings unchanged', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates long strings with ellipsis', () => {
    expect(truncate('hello world foo bar', 10)).toBe('hello w...');
  });

  it('handles exact length', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });
});

describe('priorityColor', () => {
  it('returns red for URGENT', () => {
    expect(priorityColor('URGENT')).toContain('red');
  });

  it('returns orange for HIGH', () => {
    expect(priorityColor('HIGH')).toContain('orange');
  });

  it('returns yellow for MEDIUM', () => {
    expect(priorityColor('MEDIUM')).toContain('yellow');
  });

  it('returns gray for LOW', () => {
    expect(priorityColor('LOW')).toContain('gray');
  });

  it('returns default for unknown', () => {
    expect(priorityColor('UNKNOWN')).toContain('gray');
  });
});
