/**
 * Normalises a value to an array.
 *
 * If the input is already an array it is returned unchanged, otherwise the
 * value is wrapped in a new array. This helper is useful when an API accepts
 * either a single value or an array of values and you want to work with a
 * uniform array form internally.
 *
 * @example
 * // single value
 * const single = ensureArray(42); // [42]
 *
 * // already an array
 * const multi = ensureArray([1, 2, 3]); // [1, 2, 3]
 */
export function ensureArray<T>(items: T | T[]): T[] {
	return Array.isArray(items) ? items : [items];
}


/**
 * Normalises a string or an array of strings to a string.
 *
 * A string is returned unchanged. An array of strings is joined using the
 * provided separator, which defaults to a comma.
 *
 * @param value The string or array of strings to normalise.
 * @param separator The separator to use when joining an array.
 * @returns The input string or the joined array values.
 *
 * @example
 * toDelimitedString('one'); // 'one'
 * toDelimitedString(['one', 'two']); // 'one/two'
 * toDelimitedString(['one', 'two'], ' | '); // 'one | two'
 */
export function toDelimitedString(value: string | string[], separator = '/'): string {
	return Array.isArray(value) ? value.join(separator) : value;
}

