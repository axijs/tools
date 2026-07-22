[**@axijs/emitter**](../README.md)

***

[@axijs/emitter](../README.md) / AsyncEmitter

# Class: AsyncEmitter\<T\>

Defined in: async-emitter.ts:9

An emitter intended for cases where listeners need to finish their work before
the next event is handled, such as animations or async side effects.
Use with caution when the generation rate of new events can be higher than the
time required for a listener to react.

## Extends

- [`Emitter`](Emitter.md)\<`T`\>

## Type Parameters

### T

`T` = `void`

## Constructors

### Constructor

> **new AsyncEmitter**\<`T`\>(): `AsyncEmitter`\<`T`\>

#### Returns

`AsyncEmitter`\<`T`\>

#### Inherited from

[`Emitter`](Emitter.md).[`constructor`](Emitter.md#constructor)

## Properties

### listeners

> `protected` **listeners**: `Set`\<[`Listener`](../type-aliases/Listener.md)\<`T`\>\>

Defined in: emitter.ts:10

#### Inherited from

[`Emitter`](Emitter.md).[`listeners`](Emitter.md#listeners)

## Accessors

### listenerCount

#### Get Signature

> **get** **listenerCount**(): `number`

Defined in: emitter.ts:15

Returns the number of listeners.

##### Returns

`number`

#### Inherited from

[`Emitter`](Emitter.md).[`listenerCount`](Emitter.md#listenercount)

## Methods

### clear()

> **clear**(): `void`

Defined in: emitter.ts:59

Clears all listeners.

#### Returns

`void`

#### Inherited from

[`Emitter`](Emitter.md).[`clear`](Emitter.md#clear)

***

### emit()

> **emit**(`value`): `Promise`\<`void`\>

Defined in: async-emitter.ts:10

Dispatches the event to all subscribed listeners.

#### Parameters

##### value

`T`

#### Returns

`Promise`\<`void`\>

#### Overrides

[`Emitter`](Emitter.md).[`emit`](Emitter.md#emit)

***

### once()

> **once**(`listener`): [`Subscription`](Subscription.md)

Defined in: emitter.ts:33

Subscribes a listener that triggers only once and then automatically unsubscribes.

#### Parameters

##### listener

[`Listener`](../type-aliases/Listener.md)\<`T`\>

The callback function to execute once.

#### Returns

[`Subscription`](Subscription.md)

A Subscription object (can be used to cancel before the event fires).

#### Inherited from

[`Emitter`](Emitter.md).[`once`](Emitter.md#once)

***

### subscribe()

> **subscribe**(`listener`): [`Subscription`](Subscription.md)

Defined in: emitter.ts:23

Subscribes a listener to this event.

#### Parameters

##### listener

[`Listener`](../type-aliases/Listener.md)\<`T`\>

#### Returns

[`Subscription`](Subscription.md)

A Subscription object to manage the unsubscription.

#### Inherited from

[`Emitter`](Emitter.md).[`subscribe`](Emitter.md#subscribe)

***

### unsubscribe()

> **unsubscribe**(`listener`): `boolean`

Defined in: emitter.ts:45

Manually unsubscribe by listener.

#### Parameters

##### listener

[`Listener`](../type-aliases/Listener.md)\<`T`\>

#### Returns

`boolean`

returns true if a listener has been removed, or false if it does not exist.

#### Inherited from

[`Emitter`](Emitter.md).[`unsubscribe`](Emitter.md#unsubscribe)
