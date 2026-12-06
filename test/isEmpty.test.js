import { expect } from 'chai'
import isEmpty from '../src/isEmpty.js'

// These test cases have been created with the help of AI. 
// All AI input has been reviewed by Marisa.

describe('isEmpty', () => {
  describe('isEmpty - documented behaviour (JSDoc examples)', () => {
    // Oracle for all five tests below: @example lines in src/isEmpty.js
    it('returns true for null', () => {
      expect(isEmpty(null)).to.equal(true)
    })

    it('returns true for the boolean true', () => {
      expect(isEmpty(true)).to.equal(true)
    })

    it('returns true for the number 1', () => {
      expect(isEmpty(1)).to.equal(true)
    })

    it('returns false for a non-empty array and a non-empty string', () => {
      expect(isEmpty([1, 2, 3])).to.equal(false)
      expect(isEmpty('abc')).to.equal(false)
    })

    it('returns false for an object with an own property', () => {
      expect(isEmpty({ a: 1 })).to.equal(false)
    })
  })

  describe('isEmpty - missing values', () => {
    it('returns true for undefined', () => {
      // Oracle: JSDoc (null and undefined are both "no value"; source uses == null)
      expect(isEmpty(undefined)).to.equal(true)
    })

    it('returns true when no argument is given', () => {
      // Oracle: same as undefined
      expect(isEmpty()).to.equal(true)
    })
  })

  describe('isEmpty - arrays and strings', () => {
    it('returns true for an empty array', () => {
      // Oracle: JSDoc (array-like values with length 0 are empty)
      expect(isEmpty([])).to.equal(true)
    })

    it('returns false for an array with one element', () => {
      // Oracle: JSDoc; boundary between empty (0) and not empty (1)
      expect(isEmpty([0])).to.equal(false)
    })

    it('returns false for an array whose only element is undefined', () => {
      // Oracle: JSDoc (the length is 1, so the array is not empty)
      expect(isEmpty([undefined])).to.equal(false)
    })

    it('returns true for an empty string', () => {
      // Oracle: JSDoc (a string with length 0 is empty)
      expect(isEmpty('')).to.equal(true)
    })

    it('returns false for a one-character string', () => {
      // Oracle: JSDoc; boundary between empty (0) and not empty (1)
      expect(isEmpty('a')).to.equal(false)
    })

    it('returns false for a string that has only spaces', () => {
      // Oracle: JSDoc (the length of "   " is 3). 
      expect(isEmpty('   ')).to.equal(false)
    })
  })

  describe('isEmpty - objects, maps and sets', () => {
    it('returns true for an empty object', () => {
      // Oracle: JSDoc (no own enumerable string keyed properties)
      expect(isEmpty({})).to.equal(true)
    })

    it('returns false for an object whose value is undefined', () => {
      // Oracle: JSDoc (the key exists, so the object has an own property)
      expect(isEmpty({ a: undefined })).to.equal(false)
    })

    it('returns true for an object that only has an inherited property', () => {
      // Oracle: JSDoc (only own properties count)
      expect(isEmpty(Object.create({ a: 1 }))).to.equal(true)
    })

    it('returns true for an empty Map and false for a Map with one entry', () => {
      // Oracle: JSDoc (maps are empty if their size is 0)
      expect(isEmpty(new Map())).to.equal(true)
      expect(isEmpty(new Map([['a', 1]]))).to.equal(false)
    })

    it('returns true for an empty Set and false for a Set with one value', () => {
      // Oracle: JSDoc (sets are empty if their size is 0)
      expect(isEmpty(new Set())).to.equal(true)
      expect(isEmpty(new Set([1]))).to.equal(false)
    })
  })

  describe('isEmpty - other array-like values', () => {
    it('handles the arguments object', () => {
      // Oracle: JSDoc (arguments objects are array-like and use their length)
      const noArgs = function () { return isEmpty(arguments) }
      const twoArgs = function () { return isEmpty(arguments) }
      expect(noArgs()).to.equal(true)
      expect(twoArgs(1, 2)).to.equal(false)
    })

    it('handles buffers', () => {
      // Oracle: JSDoc (buffers are array-like and use their length)
      expect(isEmpty(Buffer.from(''))).to.equal(true)
      expect(isEmpty(Buffer.from('a'))).to.equal(false)
    })

    it('handles typed arrays', () => {
      // Oracle: JSDoc (typed arrays are array-like and use their length)
      expect(isEmpty(new Uint8Array(0))).to.equal(true)
      expect(isEmpty(new Uint8Array(2))).to.equal(false)
    })
  })

  describe('isEmpty - numbers and booleans (risk for price checks)', () => {
    it('returns true for every number, including 0 and a normal price', () => {
      // Oracle: JSDoc example isEmpty(1) => true (numbers have no elements).
      // Risk for the store: isEmpty cannot check that a price was entered,
      // because a valid price like 4.5 also counts as "empty".
      expect(isEmpty(0)).to.equal(true)
      expect(isEmpty(4.5)).to.equal(true)
      expect(isEmpty(-1)).to.equal(true)
    })

    it('returns true for NaN and false-valued booleans', () => {
      // Oracle: JSDoc (same rule as for 1 and true)
      expect(isEmpty(NaN)).to.equal(true)
      expect(isEmpty(false)).to.equal(true)
    })
  })

  describe('isEmpty - store use: mandatory and optional product fields (Scenario 3)', () => {
    it('detects a missing product name (mandatory field)', () => {
      // Oracle: by hand; the name must not be empty
      expect(isEmpty('')).to.equal(true)
      expect(isEmpty('Cheese')).to.equal(false)
    })

    it('detects a missing producer (mandatory field) when it is null or undefined', () => {
      // Oracle: by hand
      expect(isEmpty(null)).to.equal(true)
      expect(isEmpty(undefined)).to.equal(true)
    })

    it('detects optional fields left blank, such as an empty contents list', () => {
      // Oracle: by hand; a producer may leave contents or category blank
      expect(isEmpty([])).to.equal(true)
      expect(isEmpty(['milk', 'salt'])).to.equal(false)
    })

    it('detects an empty product object and a filled one', () => {
      // Oracle: by hand
      expect(isEmpty({})).to.equal(true)
      expect(isEmpty({ name: 'Cheese', price: 4.5, producer: 'Farm A' })).to.equal(false)
    })
  })
})