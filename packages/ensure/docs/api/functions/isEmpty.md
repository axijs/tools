[**@axijs/ensure**](../README.md)

***

[@axijs/ensure](../README.md) / isEmpty

# Function: isEmpty()

> **isEmpty**(`value`): `boolean`

Defined in: guards.ts:136

Checks if a value is empty.
Returns `true` for `null`, `undefined`, empty strings, empty arrays, empty Maps / Sets,
and objects with no own enumerable properties.

Complex objects like DOM elements or class instances are never considered empty.

## Parameters

### value

`unknown`

The value to check.

## Returns

`boolean`

`true` if the value is considered empty, otherwise `false`.
