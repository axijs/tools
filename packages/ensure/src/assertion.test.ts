import {describe, it, expect} from 'vitest';
import {throwError, throwIf, throwIfEmpty, withAsyncErrorContext, withErrorContext} from './assertion';

describe('Error Throwing', () => {
  it('throwIf', () => {
    expect(() => throwIf(true, 'Error message')).toThrow('Error message');
    expect(() => throwIf(false, 'Error message')).not.toThrow();
  });

  it('throwIfEmpty', () => {
    expect(() => throwIfEmpty(null, 'Empty value')).toThrow('Empty value');
    expect(() => throwIfEmpty([], 'Empty array')).toThrow('Empty array');
    expect(() => throwIfEmpty('', 'Empty string')).toThrow('Empty string');

    expect(() => throwIfEmpty('Hello', 'Empty')).not.toThrow();
    expect(() => throwIfEmpty([1], 'Empty')).not.toThrow();
    expect(() => throwIfEmpty({a: 1}, 'Empty')).not.toThrow();
    expect(() => throwIfEmpty(0, 'Empty')).not.toThrow(); // 0 is not empty
  });

  it('throwError', () => {
    expect(() => throwError('Fatal')).toThrow('Fatal');
  });

  it('withErrorContext', () => {
    const originalError = new Error('Original error');

    expect(() => withErrorContext(() => {
      throw originalError;
    }, 'Failed to load data')).toThrow('Failed to load data');

    try {
      withErrorContext(() => {
        throw originalError;
      }, 'Failed to load data');
    } catch (error) {
      expect(error).toEqual(expect.objectContaining({cause: originalError}));
    }
  });

  it('withAsyncErrorContext', async () => {
    const originalError = new Error('Original error');

    await expect(withAsyncErrorContext(async () => {
      throw originalError;
    }, 'Failed to load data')).rejects.toMatchObject({
      message: 'Failed to load data',
      cause: originalError
    });

    await expect(withAsyncErrorContext(async () => 'loaded', 'Failed to load data'))
      .resolves.toBe('loaded');
  });
});
