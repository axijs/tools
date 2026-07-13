[**@axijs/emitter**](../README.md)

***

[@axijs/emitter](../README.md) / Emitter

# Class: Emitter\<T\>

Defined in: emitter.ts:9

A minimal, type-safe event emitter for a single event.
It does not manage state, it only manages subscribers and event dispatching.

## Extended by

- [`StateEmitter`](StateEmitter.md)

## Type Parameters

### T

`T` = `void`

The type of the emitted value.

## Implements

- [`Subscribable`](../type-aliases/Subscribable.md)\<`T`\>

## Constructors

### Constructor

> **new Emitter**\<`T`\>(): `Emitter`\<`T`\>

#### Returns

`Emitter`\<`T`\>

## Accessors

### listenerCount

#### Get Signature

> **get** **listenerCount**(): `number`

Defined in: emitter.ts:15

Returns the number of listeners.

##### Returns

`number`

#### Implementation of

`Subscribable.listenerCount`

## Methods

### clear()

> **clear**(): `void`

Defined in: emitter.ts:59

Clears all listeners.

#### Returns

`void`

#### Implementation of

`Subscribable.clear`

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

[`ListenerType`](../type-aliases/ListenerType.md)\<`T`\>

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

[`ListenerType`](../type-aliases/ListenerType.md)\<`T`\>

#### Returns

[`Subscription`](Subscription.md)

A Subscription object to manage the unsubscription.

#### Implementation of

`Subscribable.subscribe`

***

### unsubscribe()

> **unsubscribe**(`listener`): `boolean`

Defined in: emitter.ts:45

Manually unsubscribe by listener.

#### Parameters

##### listener

[`ListenerType`](../type-aliases/ListenerType.md)\<`T`\>

#### Returns

`boolean`

returns true if a listener has been removed, or false if it does not exist.

#### Implementation of

`Subscribable.unsubscribe`
