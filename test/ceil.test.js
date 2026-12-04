import { expect } from 'chai'
import ceil from '../src/ceil.js'

// Test cases designed together with Claude (AI-assisted), reviewed by Matias.
// Store use (test plan 2.1.2): ceil rounds the cart total up to two decimals.
// Oracle: the JSDoc in src/ceil.js ("rounded up to precision", precision defaults to 0)
// and basic math. ceil calls only .internal/createRound, which is assumed to work.

describe('ceil', () => {
  describe('ceil – JSDoc examples', () => {
    it('ceil(4.006) returns 5 (default precision 0)', () => {
      expect(ceil(4.006)).to.equal(5)
    })

    it('ceil(6.004, 2) returns 6.01', () => {
      expect(ceil(6.004, 2)).to.equal(6.01)
    })

    it('ceil(6040, -2) returns 6100 (negative precision rounds to hundreds)', () => {
      expect(ceil(6040, -2)).to.equal(6100)
    })
  })

  describe('ceil – boundary values', () => {
    it('ceil(5) returns 5 (a whole number is not changed)', () => {
      // Boundary: "greater than or equal" means a whole number stays the same
      expect(ceil(5)).to.equal(5)
    })

    it('ceil(12.5, 2) returns 12.5 (a price with fewer than 2 decimals is not changed)', () => {
      expect(ceil(12.5, 2)).to.equal(12.5)
    })

    it('ceil(0.99, 2) returns 0.99 (a price with exactly 2 decimals is not changed)', () => {
      expect(ceil(0.99, 2)).to.equal(0.99)
    })

    it('ceil(12.501, 2) returns 12.51 (just above a cent rounds up)', () => {
      expect(ceil(12.501, 2)).to.equal(12.51)
    })

    it('ceil(0.001, 2) returns 0.01 (smallest amount above zero rounds up to one cent)', () => {
      expect(ceil(0.001, 2)).to.equal(0.01)
    })
  })

  describe('ceil – equivalence classes', () => {
    it('ceil(0, 2) returns 0 (zero)', () => {
      expect(ceil(0, 2)).to.equal(0)
    })

    it('ceil(-4.5) returns -4 (negative numbers round toward positive infinity)', () => {
      expect(ceil(-4.5)).to.equal(-4)
    })

    it('ceil(1.23456, 4) returns 1.2346 (precision greater than 2)', () => {
      expect(ceil(1.23456, 4)).to.equal(1.2346)
    })
  })

  describe('ceil – negative tests', () => {
    it('ceil(NaN) returns NaN', () => {
      // Oracle: JavaScript number rules
      expect(Number.isNaN(ceil(NaN))).to.equal(true)
    })
  })

  describe('ceil – store risk: floating-point cart totals', () => {
    it('ceil(0.1 + 0.2, 2) returns 0.31, so a 0.30 € cart could be charged 0.31 €', () => {
      // In JavaScript 0.1 + 0.2 = 0.30000000000000004. Rounding that UP to two
      // decimals is 0.31, which is correct by ceil's own definition (JSDoc).
      // This is not a library defect, but a risk in how the store would use ceil
      // for money totals. Discussed in the test report.
      expect(ceil(0.1 + 0.2, 2)).to.equal(0.31)
    })
  })
})