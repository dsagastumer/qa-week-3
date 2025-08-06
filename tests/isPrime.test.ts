import { describe, it, expect } from 'vitest';
import { isPrime } from '../src/isPrime';

describe('isPrime', () => {
  it('detecta números primos correctamente', () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);
    expect(isPrime(17)).toBe(true);
  });

  it('detecta números no primos correctamente', () => {
    expect(isPrime(1)).toBe(false);
    expect(isPrime(4)).toBe(false);
    expect(isPrime(100)).toBe(false);
  });
});
