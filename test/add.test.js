import { expect } from 'chai'
import add from '../src/add.js'

describe('add', () => {
  describe('add – Phase 1 planned tests (Test plan Table 4)', () => {
    // Exact equality preserves the plan's specified money results; a tolerance could hide rounding discrepancies.
    it('add(2, 3) returns 5 (two integers)', () => {
      const result = add(2, 3)
      expect(result).to.equal(5)
    })

    it('add(20000, 5000) returns 25000 (large values)', () => {
      const result = add(20000, 5000)
      expect(result).to.equal(25000)
    })

    it('add(0.1, 0.3) returns 0.4 (decimal values)', () => {
      const result = add(0.1, 0.3)
      expect(result).to.equal(0.4)
    })

    it('add(2, 0.3) returns 2.3 (one decimal and one integer)', () => {
      const result = add(2, 0.3)
      expect(result).to.equal(2.3)
    })

    it('add(0.01, 0.01) returns 0.02 (smallest possible price values)', () => {
      const result = add(0.01, 0.01)
      expect(result).to.equal(0.02)
    })

    it('add(20000, 0.01) returns 20000.01 (small and large value)', () => {
      const result = add(20000, 0.01)
      expect(result).to.equal(20000.01)
    })

    it('add(2, 0) returns 2 (one value is zero)', () => {
      const result = add(2, 0)
      expect(result).to.equal(2)
    })

    it('add(0, 0) returns 0 (both values are zero)', () => {
      const result = add(0, 0)
      expect(result).to.equal(0)
    })

    it('add(-1, 2) returns 1 (negative value)', () => {
      const result = add(-1, 2)
      expect(result).to.equal(1)
    })

    it('add(-1, -2) returns -3 (two negative values)', () => {
      const result = add(-1, -2)
      expect(result).to.equal(-3)
    })
  })
})

// Paste this block at the end of test/add.test.js, below the Phase 1 planned suite.
// The imports (expect, add) are already at the top of add.test.js, so don't paste them twice.

describe('add – AI-generated tests (Claude)', () => {
  // Floating-point note: JavaScript numbers can't store most decimals exactly
  // (0.1 + 0.2 = 0.30000000000000004). add does not promise exact decimal money
  // arithmetic, so decimal results are checked with closeTo (tolerance 1e-9).
  // Rounding to cents is the job of ceil, not add.
  const EPS = 1e-9

  describe('documented behaviour (JSDoc example)', () => {
    it('add(6, 4) returns 10', () => {
      // Oracle: JSDoc @example in src/add.js
      expect(add(6, 4)).to.equal(10)
    })
  })

  describe('integers', () => {
    it('add(4, 6) equals add(6, 4) (order does not matter)', () => {
      // Oracle: math (addition is commutative)
      expect(add(4, 6)).to.equal(add(6, 4))
    })

    it('add(-5, 5) returns 0 (opposite numbers cancel out)', () => {
      // Oracle: math
      expect(add(-5, 5)).to.equal(0)
    })

    it('add(1000000, 2000000) returns 3000000 (large whole numbers)', () => {
      // Oracle: math
      expect(add(1000000, 2000000)).to.equal(3000000)
    })
  })

  describe('prices with decimals (store use)', () => {
    it('add(12.5, 0.99) is 13.49 (two typical prices)', () => {
      // Oracle: math
      expect(add(12.5, 0.99)).to.be.closeTo(13.49, EPS)
    })

    it('add(0.1, 0.2) is 0.3 within floating-point tolerance', () => {
      // Oracle: math; tolerance explained at the top of this suite
      expect(add(0.1, 0.2)).to.be.closeTo(0.3, EPS)
    })

    it('add(9999.99, 0.01) is 10000 (high price plus one cent)', () => {
      // Oracle: math
      expect(add(9999.99, 0.01)).to.be.closeTo(10000, EPS)
    })

    it('adding a cart of 0.99, 12.50 and 9999.99 step by step gives 10013.48', () => {
      // Oracle: math (0.99 + 12.50 + 9999.99)
      const total = add(add(0.99, 12.5), 9999.99)
      expect(total).to.be.closeTo(10013.48, EPS)
    })

    it('add(-12.5, 12.5) returns 0 (a refund cancels a price)', () => {
      // Oracle: math
      expect(add(-12.5, 12.5)).to.equal(0)
    })
  })

  describe('special numeric values', () => {
    it('add(NaN, 1) returns NaN', () => {
      // Oracle: JavaScript number rules (any arithmetic with NaN gives NaN)
      expect(Number.isNaN(add(NaN, 1))).to.equal(true)
    })

    it('add(Infinity, 1) returns Infinity', () => {
      // Oracle: JavaScript number rules
      expect(add(Infinity, 1)).to.equal(Infinity)
    })

    it('add(Number.MAX_SAFE_INTEGER, 1) returns 9007199254740992', () => {
      // Oracle: math; the largest safe integer plus one is still exactly representable
      expect(add(Number.MAX_SAFE_INTEGER, 1)).to.equal(9007199254740992)
    })
  })

  describe('missing arguments', () => {
    it('add(5) returns 5 (a missing addend does not change the total)', () => {
      // Oracle: assumption; lodash documents add as returning the other value
      // when one is undefined. Not stated in this library's JSDoc.
      expect(add(5)).to.equal(5)
    })

    it('add(undefined, 5) returns 5', () => {
      // Oracle: same assumption as above
      expect(add(undefined, 5)).to.equal(5)
    })

    it('add() with no arguments returns 0', () => {
      // Oracle: assumption; an empty sum is 0 (lodash behaviour)
      expect(add()).to.equal(0)
    })
  })

  describe('input outside the documented contract (JSDoc says numbers only)', () => {
    it('add("6", "4") does not return the number 10, so price text must go through toNumber first', () => {
      // Oracle: JSDoc @param types are {number}. String input is outside the contract,
      // and plain JavaScript joins strings ("6" + "4" = "64"). This test records the
      // risk for the store: the front-end must convert price text before calling add.
      expect(add('6', '4')).to.not.equal(10)
    })
  })
})
