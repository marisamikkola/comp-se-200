import { expect } from 'chai'
import filter from '../src/filter.js'

// These tests were created with the help of AI and reviewed by Marisa.

describe('filter', () => {
  // Fake product list used by the store-related tests (Scenario 1).
  const products = [
    { name: 'Cheese', category: 'dairy', price: 4.5, producer: 'Farm A' },
    { name: 'Milk', category: 'dairy', price: 1.2, producer: 'Farm B' },
    { name: 'Bread', category: 'bakery', price: 3.0, producer: 'Bakery C' },
    { name: 'Jam', category: 'preserves', price: 5.5, producer: 'Farm A' }
  ]

  describe('filter - documented behaviour (JSDoc example)', () => {
    it('returns only the active users', () => {
      // Oracle: JSDoc @example in src/filter.js
      const users = [
        { user: 'barney', active: true },
        { user: 'fred', active: false }
      ]
      const result = filter(users, ({ active }) => active)
      expect(result).to.deep.equal([{ user: 'barney', active: true }])
    })

    it('calls the predicate with (value, index, array)', () => {
      // Oracle: JSDoc (the predicate is invoked with three arguments)
      const arr = ['a', 'b']
      const calls = []
      filter(arr, (value, index, array) => {
        calls.push({ value, index, array })
        return true
      })
      expect(calls).to.have.lengthOf(2)
      expect(calls[0]).to.include({ value: 'a', index: 0 })
      expect(calls[1]).to.include({ value: 'b', index: 1 })
      expect(calls[0].array).to.equal(arr)
    })
  })

  describe('filter - returned array', () => {
    it('keeps all items when every item matches', () => {
      // Oracle: JSDoc (all elements the predicate returns truthy for)
      expect(filter([1, 2, 3], () => true)).to.deep.equal([1, 2, 3])
    })

    it('keeps the original order and duplicate values', () => {
      // Oracle: JSDoc (elements are iterated in order)
      expect(filter([3, 1, 3, 2], n => n >= 2)).to.deep.equal([3, 3, 2])
    })

    it('returns a new array and does not change the original', () => {
      // Oracle: JSDoc note ("this method returns a new array")
      const arr = [1, 2, 3]
      const result = filter(arr, () => true)
      expect(result).to.not.equal(arr)
      expect(arr).to.deep.equal([1, 2, 3])
    })

    it('uses truthy and falsy values of the predicate, not only true and false', () => {
      // Oracle: JSDoc ("predicate returns truthy for")
      const result = filter([0, 1, '', 'a', null, 2, NaN], x => x)
      expect(result).to.deep.equal([1, 'a', 2])
    })
  })

  describe('filter - no matches and empty input (KNOWN BUG: returns [[]])', () => {
    // Oracle for the four tests below: JSDoc ("returns the new filtered array")
    // An empty result should be []. The library starts the result as [[]],
    // so it returns an array holding one empty array when nothing matches.
    it('returns an empty array when no item matches [#12]', () => {
      expect(filter([1, 2, 3], n => n > 10)).to.deep.equal([])
    })

    it('returns an empty array for an empty input array [#12]', () => {
      expect(filter([], () => true)).to.deep.equal([])
    })

    it('returns an empty array when the input is null [#12]', () => {
      expect(filter(null, () => true)).to.deep.equal([])
    })

    it('returns an empty array when the input is undefined [#12]', () => {
      expect(filter(undefined, () => true)).to.deep.equal([])
    })
  })

  describe('filter - store use: searching and filtering products (Scenario 1)', () => {
    it('filters by category', () => {
      // Oracle: expected products counted by hand from the fake list
      const result = filter(products, p => p.category === 'dairy')
      expect(result.map(p => p.name)).to.deep.equal(['Cheese', 'Milk'])
    })

    it('filters by price range, including both boundary prices', () => {
      // Oracle: by hand (prices 3.0 and 4.5 are the boundaries)
      const result = filter(products, p => p.price >= 3.0 && p.price <= 4.5)
      expect(result.map(p => p.name)).to.deep.equal(['Cheese', 'Bread'])
    })

    it('filters by producer', () => {
      // Oracle: by hand
      const result = filter(products, p => p.producer === 'Farm A')
      expect(result.map(p => p.name)).to.deep.equal(['Cheese', 'Jam'])
    })

    it('combines two filters (category and price)', () => {
      // Oracle: by hand
      const result = filter(products, p => p.category === 'dairy' && p.price < 2)
      expect(result.map(p => p.name)).to.deep.equal(['Milk'])
    })

    it('returns an empty list when no product matches the search [#12]', () => {
      // Oracle: by hand; a search with no result should give an empty list
      const result = filter(products, p => p.producer === 'Unknown farm')
      expect(result).to.deep.equal([])
    })
  })

  describe('filter - negative tests', () => {
    it('passes on an error thrown inside the predicate', () => {
      // Oracle: JavaScript rules (errors are not swallowed)
      expect(() => filter([1], () => { throw new Error('boom') })).to.throw('boom')
    })

    it('throws a TypeError when the predicate is not a function', () => {
      // Oracle: assumption; calling a non-function throws in JavaScript
      expect(() => filter([1, 2], undefined)).to.throw(TypeError)
    })

    it('does not call the predicate for an empty array', () => {
      // Oracle: JSDoc (the predicate is only invoked per element)
      let calls = 0
      filter([], () => { calls++; return true })
      expect(calls).to.equal(0)
    })
  })
})