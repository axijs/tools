[**@axijs/emitter**](../README.md)

***

[@axijs/emitter](../README.md) / Subscribable

# Type Alias: Subscribable\<T\>

> **Subscribable**\<`T`\> = `object`

Defined in: types.ts:9

Defines the public, read-only contract for an event emitter.
It allows subscribing to an event but not emitting it.

## Type Parameters

### T

`T`

The type of the emitted value.

## Properties

### listenerCount

> `readonly` **listenerCount**: `number`

Defined in: types.ts:10

## Methods

### clear()

> **clear**(): `void`

Defined in: types.ts:20

#### Returns

`void`

***

### subscribe()

> **subscribe**(`listener`): [`Unsubscribable`](../interfaces/Unsubscribable.md)

Defined in: types.ts:16

Subscribes a listener to this event.

#### Parameters

##### listener

(`value`) => `void`

#### Returns

[`Unsubscribable`](../interfaces/Unsubscribable.md)

A function to unsubscribe the listener.

***

### unsubscribe()

> **unsubscribe**(`listener`): `boolean`

Defined in: types.ts:18

#### Parameters

##### listener

(`value`) => `void`

#### Returns

`boolean`
