import { describe, expect, it } from 'vitest';

import { pascalCase } from './pascal-case';

describe('pascalCase', () => {
  it('converts camelCase to PascalCase', () => {
    expect(pascalCase('firstSecond')).toBe('FirstSecond');
  });

  it('converts kebab-case to PascalCase', () => {
    expect(pascalCase('first-second')).toBe('FirstSecond');
  });

  it('converts snake_case to PascalCase', () => {
    expect(pascalCase('first_second')).toBe('FirstSecond');
  });
});
