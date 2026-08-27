import {describe, it, expect} from 'vitest';
import {ensureArray, toDelimitedString} from './normalize';

describe('Test ensureArray', () => {
  it('wraps a single value into an array', () => {
    const result = ensureArray(42);
    expect(result).toEqual([42]);
  });

  it('returns the same array when already an array', () => {
    const arr = [1, 2, 3];
    const result = ensureArray(arr);
    expect(result).toBe(arr);
  });

  it('handles empty array correctly', () => {
    const result = ensureArray([]);
    expect(result).toStrictEqual([]);
  });
});

describe('Test toDelimitedString', () => {
  it('returns a string unchanged', () => {
    expect(toDelimitedString('one')).toBe('one');
  });

  it('joins an array with the default separator', () => {
    expect(toDelimitedString(['one', 'two', 'three'])).toBe('one/two/three');
  });

  it('joins an array with a custom separator', () => {
    expect(toDelimitedString(['one', 'two', 'three'], ' | ')).toBe('one | two | three');
  });

  it('returns an empty string for an empty array', () => {
    expect(toDelimitedString([])).toBe('');
  });
});
