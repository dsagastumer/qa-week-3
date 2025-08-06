import { describe, it, expect } from 'vitest';
import { reverseString } from '../src/reverseString';

describe('reverseString', () => {
  it('invierte una palabra', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  it('invierte una frase con espacios', () => {
    expect(reverseString('abc def')).toBe('fed cba');
  });
});
