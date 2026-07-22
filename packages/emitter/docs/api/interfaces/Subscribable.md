[**@axijs/emitter**](../README.md)

***

[@axijs/emitter](../README.md) / Subscribable

# Interface: Subscribable\<T\>

Defined in: types.ts:8

Defines the public, read-only contract for an event emitter.
It allows subscribing to an event but not emitting it.

## Type Parameters

### T

`T`

The type of the emitted value.

## Properties

### listenerCount

> `readonly` **listenerCount**: `number`

Defined in: types.ts:9

## Methods

### clear()

> **clear**(): `void`

Defined in: types.ts:19

#### Returns

`void`

***

### subscribe()

> **subscribe**(`listener`): [`Unsubscribable`](Unsubscribable.md)

Defined in: types.ts:15

Subscribes a listener to this event.

#### Parameters

##### listener

[`Listener`](../type-aliases/Listener.md)\<`T`\>

#### Returns

[`Unsubscribable`](Unsubscribable.md)

A function to unsubscribe the listener.

***

### unsubscribe()

> **unsubscribe**(`listener`): `boolean`

Defined in: types.ts:17

#### Parameters

##### listener

[`Listener`](../type-aliases/Listener.md)\<`T`\>

#### Returns

`boolean`
