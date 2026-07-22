[**@axijs/emitter**](../README.md)

***

[@axijs/emitter](../README.md) / StateEmitter

# Class: StateEmitter\<T\>

Defined in: state-emitter.ts:13

An Emitter that stores the last emitted value.
New subscribers immediately receive the last value upon subscription.

## Extends

- [`Emitter`](Emitter.md)\<`T`\>

## Type Parameters

### T

`T`

## Constructors

### Constructor

> **new StateEmitter**\<`T`\>(`initialValue?`, `options?`): `StateEmitter`\<`T`\>

Defined in: state-emitter.ts:22

#### Parameters

##### initialValue?

`T`

Optional initial value to set.

##### options?

[`StateEmitterOptions`](../interfaces/StateEmitterOptions.md)\<`T`\> = `{}`

Optional behavior flags.

#### Returns

`StateEmitter`\<`T`\>

#### Overrides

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

***

### value

#### Get Signature

> **get** **value**(): `T` \| `undefined`

Defined in: state-emitter.ts:32

Gets the current value synchronously without subscribing.

##### Returns

`T` \| `undefined`

## Methods

### clear()

> **clear**(): `void`

Defined in: state-emitter.ts:64

Clears all listeners.

#### Returns

`void`

#### Overrides

[`Emitter`](Emitter.md).[`clear`](Emitter.md#clear)

***

### emit()

> **emit**(`value`): `void`

Defined in: state-emitter.ts:40

Updates the state and notifies all listeners.

#### Parameters

##### value

`T`

The new value.

#### Returns

`void`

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

Defined in: state-emitter.ts:54

Subscribes to the event. If a value exists, the listener is called immediately.

#### Parameters

##### listener

(`value`) => `void`

The callback function.

#### Returns

[`Subscription`](Subscription.md)

A Subscription object.

#### Overrides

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
