[**@axijs/emitter**](../README.md)

***

[@axijs/emitter](../README.md) / Emitter

# Class: Emitter\<T\>

Defined in: emitter.ts:9

A minimal, type-safe event emitter for a single event.
It does not manage state, it only manages subscribers and event dispatching.

## Extended by

- [`AsyncEmitter`](AsyncEmitter.md)
- [`StateEmitter`](StateEmitter.md)

## Type Parameters

### T

`T` = `void`

The type of the emitted value.

## Implements

- [`Subscribable`](../interfaces/Subscribable.md)\<`T`\>

## Constructors

### Constructor

> **new Emitter**\<`T`\>(): `Emitter`\<`T`\>

#### Returns

`Emitter`\<`T`\>

## Properties

### listeners

> `protected` **listeners**: `Set`\<[`Listener`](../type-aliases/Listener.md)\<`T`\>\>

Defined in: emitter.ts:10

## Accessors

### listenerCount

#### Get Signature

> **get** **listenerCount**(): `number`

Defined in: emitter.ts:15

Returns the number of listeners.

##### Returns

`number`

#### Implementation of

[`Subscribable`](../interfaces/Subscribable.md).[`listenerCount`](../interfaces/Subscribable.md#listenercount)

## Methods

### clear()

> **clear**(): `void`

Defined in: emitter.ts:59

Clears all listeners.

#### Returns

`void`

#### Implementation of

[`Subscribable`](../interfaces/Subscribable.md).[`clear`](../interfaces/Subscribable.md#clear)

***

### emit()

> **emit**(`value`): `void`

Defined in: emitter.ts:52

Dispatches the event to all subscribed listeners.

#### Parameters

##### value

`T`

#### Returns

`void`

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

#### Implementation of

[`Subscribable`](../interfaces/Subscribable.md).[`subscribe`](../interfaces/Subscribable.md#subscribe)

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

#### Implementation of

[`Subscribable`](../interfaces/Subscribable.md).[`unsubscribe`](../interfaces/Subscribable.md#unsubscribe)
