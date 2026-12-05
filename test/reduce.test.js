import { expect } from 'chai'
import reduce from '../src/reduce.js'

// Prices are decimals, so money sums are compared with a small tolerance.
const EPS = 1e-9

describe('reduce', () => {
  describe('reduce - documented behaviour (JSDoc examples)', () => {
    it('sums [1, 2] with initial value 0 and returns 3', () => {
      // Oracle: JSDoc @example in src/reduce.js
      const result = reduce([1, 2], (sum, n) => sum + n, 0)
      expect(result).to.equal(3)
    })

    it('groups keys by value for an object collection', () => {
      // Oracle: JSDoc @example in src/reduce.js (key order is not guaranteed)
      const result = reduce(
        { a: 1, b: 2, c: 1 },
        (res, value, key) => {
          (res[value] || (res[value] = [])).push(key)
          return res
        },
        {}
      )
      expect(Object.keys(result)).to.have.members(['1', '2'])
      expect(result['1']).to.have.members(['a', 'c'])
      expect(result['2']).to.deep.equal(['b'])
    })
  })

  describe('reduce - cart totals (store use, Scenario 2)', () => {
    const cartTotal = items =>
      reduce(items, (sum, item) => sum + item.price * item.quantity, 0)

    it('calculates the total of a normal cart', () => {
      // Oracle: math (12.50 * 2 + 0.99 * 1)
      const items = [
        { price: 12.5, quantity: 2 },
        { price: 0.99, quantity: 1 }
      ]
      expect(cartTotal(items)).to.be.closeTo(25.99, EPS)
    })

    it('returns 0 for an empty cart', () => {
      // Oracle: an empty sum with initial value 0 is 0
      expect(cartTotal([])).to.equal(0)
    })

    it('handles a cart with one item', () => {
      // Oracle: math
      expect(cartTotal([{ price: 4.5, quantity: 3 }])).to.be.closeTo(13.5, EPS)
    })

    it('handles a cart with many small-price items', () => {
      // Oracle: math (100 items of 0.10 cost 10)
      const items = Array.from({ length: 100 }, () => ({ price: 0.1, quantity: 1 }))
      expect(cartTotal(items)).to.be.closeTo(10, EPS)
    })
  })

  describe('reduce - initial value (accumulator) rules', () => {
    it('uses the first element as the start when no initial value is given', () => {
      // Oracle: JSDoc ("the first element is used as the initial value")
      expect(reduce([1, 2, 3], (a, b) => a + b)).to.equal(6)
    })

    it('returns the only element without calling the iteratee for one element and no initial value', () => {
      // Oracle: JSDoc (first element is the initial value, nothing is left to iterate)
      let calls = 0
      const result = reduce([5], () => { calls++; return 99 })
      expect(result).to.equal(5)
      expect(calls).to.equal(0)
    })

    it('returns undefined for an empty array and no initial value', () => {
      // Oracle: assumption from lodash behaviour, not stated in this library's JSDoc
      expect(reduce([], (a, b) => a + b)).to.equal(undefined)
    })

    it('returns the initial value for an empty array', () => {
      // Oracle: assumption from lodash behaviour, not stated in this library's JSDoc
      expect(reduce([], (a, b) => a + b, 42)).to.equal(42)
    })

    it('treats an explicit undefined initial value as given', () => {
      // Oracle: source code (arguments.length decides, not the value)
      const seen = []
      reduce([1, 2], (acc, v) => { seen.push(acc); return v }, undefined)
      expect(seen).to.deep.equal([undefined, 1])
    })
  })

  describe('reduce - iteratee arguments and order', () => {
    it('calls the iteratee with (accumulator, value, index, collection) in order', () => {
      // Oracle: JSDoc (iteratee is invoked with four arguments)
      const arr = [10, 20]
      const calls = []
      reduce(arr, (acc, value, index, collection) => {
        calls.push({ acc, value, index, collection })
        return acc + value
      }, 0)
      expect(calls).to.have.lengthOf(2)
      expect(calls[0]).to.include({ acc: 0, value: 10, index: 0 })
      expect(calls[1]).to.include({ acc: 10, value: 20, index: 1 })
      expect(calls[0].collection).to.equal(arr)
    })

    it('passes object keys as the third iteratee argument', () => {
      // Oracle: JSDoc (index|key)
      const keys = reduce({ x: 1, y: 2 }, (acc, value, key) => acc.concat(key), [])
      expect(keys).to.have.members(['x', 'y'])
    })

    it('adds up the values of an object collection', () => {
      // Oracle: math
      expect(reduce({ a: 1, b: 2, c: 3 }, (sum, v) => sum + v, 0)).to.equal(6)
    })

    it('does not change the original array', () => {
      // Oracle: reduce only reads the collection
      const arr = [1, 2, 3]
      reduce(arr, (sum, n) => sum + n, 0)
      expect(arr).to.deep.equal([1, 2, 3])
    })
  })

  describe('reduce - negative tests (outside the documented contract)', () => {
    it('returns the initial value when the collection is null', () => {
      // Oracle: assumption from lodash behaviour; null should not crash the store
      expect(reduce(null, (a, b) => a + b, 7)).to.equal(7)
    })

    it('returns the initial value when the collection is undefined', () => {
      // Oracle: assumption from lodash behaviour
      expect(reduce(undefined, (a, b) => a + b, 7)).to.equal(7)
    })

    it('passes on an error thrown inside the iteratee', () => {
      // Oracle: JavaScript rules (errors are not swallowed)
      expect(() => reduce([1], () => { throw new Error('boom') }, 0)).to.throw('boom')
    })

    it('throws a TypeError when the iteratee is not a function', () => {
      // Oracle: assumption; calling a non-function throws in JavaScript
      expect(() => reduce([1, 2], undefined, 0)).to.throw(TypeError)
    })
  })
})