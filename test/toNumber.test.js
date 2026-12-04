import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

// Test cases designed together with Claude (AI-assisted), reviewed by Matias.
// Store use (test plan 2.1.2 and 2.1.3): converts typed price and quantity text to numbers.
// Oracle: the JSDoc examples in src/toNumber.js. Where the JSDoc is silent, the expected
// values follow JavaScript's standard number conversion (ECMAScript ToNumber), which the
// function uses for plain strings and other non-object values.
// Note: toNumber imports isObject and isSymbol from src/ (not .internal), so the tests in the
// "other types" and "objects" groups also exercise those functions (low-level integration).

describe('toNumber', () => {
  describe('toNumber – JSDoc examples', () => {
    it('toNumber(3.2) returns 3.2', () => {
      expect(toNumber(3.2)).to.equal(3.2)
    })

    it('toNumber(Number.MIN_VALUE) returns 5e-324', () => {
      expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
    })

    it('toNumber(Infinity) returns Infinity', () => {
      expect(toNumber(Infinity)).to.equal(Infinity)
    })

    it("toNumber('3.2') returns 3.2", () => {
      expect(toNumber('3.2')).to.equal(3.2)
    })
  })

  describe('toNumber – normal store input (equivalence classes)', () => {
    it("toNumber('12.50') returns 12.5 (typical typed price)", () => {
      expect(toNumber('12.50')).to.equal(12.5)
    })

    it("toNumber('  12.50  ') returns 12.5 (spaces around the value are trimmed)", () => {
      expect(toNumber('  12.50  ')).to.equal(12.5)
    })

    it("toNumber('-5') returns -5 (negative number as text)", () => {
      expect(toNumber('-5')).to.equal(-5)
    })

    it("toNumber('1e3') returns 1000 (scientific notation is a valid number)", () => {
      expect(toNumber('1e3')).to.equal(1000)
    })
  })

  describe('toNumber – risky store input (negative tests, store risks)', () => {
    // These follow JavaScript's conversion rules, so they are expected to pass.
    // They are not library defects, but they show input the store must validate
    // BEFORE calling toNumber. Discussed in the test report.

    it("toNumber('') returns 0, so an empty price field would become a free product", () => {
      // Store risk: check mandatory fields with isEmpty first.
      // Note: the JSDoc does not say what an empty string should give.
      expect(toNumber('')).to.equal(0)
    })

    it("toNumber('   ') returns 0 (a field with only spaces also becomes 0)", () => {
      expect(toNumber('   ')).to.equal(0)
    })

    it("toNumber('12,50') returns NaN (Finnish decimal comma is not understood)", () => {
      // Store risk: the front-end must turn the comma into a dot first (test plan 2.1.2).
      expect(toNumber('12,50')).to.be.NaN
    })

    it("toNumber('12.50 €') returns NaN (a currency sign breaks the conversion)", () => {
      expect(toNumber('12.50 €')).to.be.NaN
    })
  })

  describe('toNumber – other non-string types', () => {
    it('toNumber(null) returns 0', () => {
      expect(toNumber(null)).to.equal(0)
    })

    it('toNumber(undefined) returns NaN', () => {
      expect(toNumber(undefined)).to.be.NaN
    })

    it('toNumber(true) returns 1', () => {
      expect(toNumber(true)).to.equal(1)
    })

    it("toNumber(Symbol('price')) returns NaN (symbols cannot be numbers)", () => {
      // Uses isSymbol from src/
      expect(toNumber(Symbol('price'))).to.be.NaN
    })
  })

  describe('toNumber – objects', () => {
    // Uses isObject from src/

    it('toNumber(new Number(5)) returns 5 (valueOf gives a number)', () => {
      expect(toNumber(new Number(5))).to.equal(5)
    })

    it('toNumber(new Date(0)) returns 0 (valueOf gives the timestamp)', () => {
      expect(toNumber(new Date(0))).to.equal(0)
    })

    it("toNumber({ valueOf: () => '12.50' }) returns 12.5 (valueOf gives text, then converted)", () => {
      expect(toNumber({ valueOf: () => '12.50' })).to.equal(12.5)
    })

    it('toNumber([5]) returns 5 (an array becomes the text "5")', () => {
      expect(toNumber([5])).to.equal(5)
    })

    it('toNumber({}) returns NaN (becomes the text "[object Object]")', () => {
      expect(toNumber({})).to.be.NaN
    })
  })

  describe('toNumber – special string formats', () => {
    it("toNumber('0b101') returns 5 (binary)", () => {
      expect(toNumber('0b101')).to.equal(5)
    })

    it("toNumber('0o17') returns 15 (octal)", () => {
      expect(toNumber('0o17')).to.equal(15)
    })

    it("toNumber('0x1A') returns 26 (unsigned hexadecimal)", () => {
      expect(toNumber('0x1A')).to.equal(26)
    })

    it("toNumber('-0x1A') returns NaN (signed hexadecimal is rejected)", () => {
      expect(toNumber('-0x1A')).to.be.NaN
    })

    it("toNumber('0b102') returns NaN (2 is not a binary digit)", () => {
      expect(toNumber('0b102')).to.be.NaN
    })
  })
})