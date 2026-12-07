import { expect } from 'chai'
import defaultTo from '../src/defaultTo.js'

// These test cases have been designed with the help of AI.
// All AI input has been reviewed by Marisa.

describe('defaultTo', () => {
  describe('defaultTo - documented behaviour (JSDoc examples)', () => {
    it('returns the value when it is given', () => {
      // Oracle: JSDoc @example, defaultTo(1, 10) => 1
      expect(defaultTo(1, 10)).to.equal(1)
    })

    it('returns the default value when the value is undefined', () => {
      // Oracle: JSDoc @example, defaultTo(undefined, 10) => 10
      expect(defaultTo(undefined, 10)).to.equal(10)
    })

    it('returns the default value when the value is null', () => {
      // Oracle: JSDoc description ("if value is NaN, null, or undefined")
      expect(defaultTo(null, 10)).to.equal(10)
    })
  })

  describe('defaultTo - NaN (KNOWN BUG: NaN is returned instead of the default)', () => {
    // Oracle for both tests: JSDoc says the default value is returned if the
    // value is NaN. The source only checks "value == null", so NaN is not replaced.
    it('returns the default value when the value is NaN [#13]', () => {
      expect(defaultTo(NaN, 10)).to.equal(10)
    })

    it('replaces a failed price conversion (NaN) with the default price 0 [#13]', () => {
      // Store use: text that cannot be converted to a number gives NaN, and the
      // front-end would expect the default to be used.
      expect(defaultTo(NaN, 0)).to.equal(0)
    })
  })

  describe('defaultTo - values that must be kept', () => {
    it('keeps 0 as a real value', () => {
      // Oracle: JSDoc (only NaN, null and undefined are replaced)
      expect(defaultTo(0, 10)).to.equal(0)
    })

    it('keeps an empty string as a real value', () => {
      // Oracle: JSDoc (only NaN, null and undefined are replaced)
      expect(defaultTo('', 'Not specified')).to.equal('')
    })

    it('keeps false as a real value', () => {
      // Oracle: JSDoc (only NaN, null and undefined are replaced)
      expect(defaultTo(false, true)).to.equal(false)
    })

    it('keeps a negative number', () => {
      // Oracle: JSDoc (only NaN, null and undefined are replaced)
      expect(defaultTo(-5, 10)).to.equal(-5)
    })

    it('does not change the type of the value', () => {
      // Oracle: JSDoc (returns the resolved value as it is)
      expect(defaultTo('5', 10)).to.equal('5')
    })
  })

  describe('defaultTo - objects and other default values', () => {
    it('returns the same array or object, not a copy', () => {
      // Oracle: JSDoc (returns the value as it is)
      const list = ['milk']
      const product = { name: 'Cheese' }
      expect(defaultTo(list, [])).to.equal(list)
      expect(defaultTo(product, {})).to.equal(product)
    })

    it('returns the same default object that was given', () => {
      // Oracle: JSDoc (returns defaultValue as it is)
      const fallback = ['none']
      expect(defaultTo(undefined, fallback)).to.equal(fallback)
    })

    it('returns undefined when no default is given and the value is missing', () => {
      // Oracle: JavaScript rules (a missing argument is undefined)
      expect(defaultTo(undefined)).to.equal(undefined)
      expect(defaultTo()).to.equal(undefined)
    })

    it('returns null as the default value when null is the chosen default', () => {
      // Oracle: JSDoc (the default is returned as it is)
      expect(defaultTo(undefined, null)).to.equal(null)
    })
  })

  describe('defaultTo - store use: optional product fields left blank (Scenario 3)', () => {
    it('fills a missing category with a default text', () => {
      // Oracle: by hand; the producer left the category out
      expect(defaultTo(undefined, 'Not specified')).to.equal('Not specified')
      expect(defaultTo(null, 'Not specified')).to.equal('Not specified')
    })

    it('keeps a category that the producer entered', () => {
      // Oracle: by hand
      expect(defaultTo('dairy', 'Not specified')).to.equal('dairy')
    })

    it('does not fill a blank category that is an empty string', () => {
      // Oracle: JSDoc (empty string is kept). 
      expect(defaultTo('', 'Not specified')).to.equal('')
    })

    it('keeps a price of 0.00 and does not replace it', () => {
      // Oracle: JSDoc (0 is not replaced)
      expect(defaultTo(0, 1)).to.equal(0)
    })
  })
})