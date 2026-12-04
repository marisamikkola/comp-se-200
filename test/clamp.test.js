import { expect } from 'chai'
import clamp from '../src/clamp.js'

// Test cases designed together with Claude (AI-assisted), reviewed by Matias.
// Store use (test plan 2.1.2): keeps a cart quantity inside the allowed range.
// Store context used in the tests: quantity range 1 to 10.
// Oracle: the JSDoc examples in src/clamp.js and the meaning of clamping a number
// to an inclusive range [lower, upper]. clamp has no imports.
//
// Suspected defect: the two comparisons inside the function seem reversed compared with the
// original lodash code (>= upper / <= lower instead of <= upper / >= lower). If so, the tests
// marked "fails with the suspected defect" are expected to FAIL. Their expected values must
// NOT be changed to make them pass. Defect report: GitHub Issue #__ (add the number when filed).

describe('clamp', () => {
  describe('clamp – JSDoc examples', () => {
    it('clamp(-10, -5, 5) returns -5 (value below the range is raised to lower)', () => {
      // Passes even with the suspected defect, by coincidence
      expect(clamp(-10, -5, 5)).to.equal(-5)
    })

    it('clamp(10, -5, 5) returns 5 (value above the range is lowered to upper)', () => {
      // Fails with the suspected defect
      expect(clamp(10, -5, 5)).to.equal(5)
    })
  })

  describe('clamp – equivalence classes', () => {
    it('clamp(3, 1, 10) returns 3 (a quantity inside the range is not changed)', () => {
      // Fails with the suspected defect
      expect(clamp(3, 1, 10)).to.equal(3)
    })

    it('clamp(4.5, 1, 10) returns 4.5 (clamp does not round decimals)', () => {
      // Fails with the suspected defect.
      // Store note: clamp does not check for whole numbers; the store must do that separately.
      expect(clamp(4.5, 1, 10)).to.equal(4.5)
    })
  })

  describe('clamp – boundary values', () => {
    it('clamp(1, 1, 10) returns 1 (exactly the lower bound)', () => {
      expect(clamp(1, 1, 10)).to.equal(1)
    })

    it('clamp(10, 1, 10) returns 10 (exactly the upper bound)', () => {
      // Fails with the suspected defect
      expect(clamp(10, 1, 10)).to.equal(10)
    })

    it('clamp(0, 1, 10) returns 1 (just below the lower bound)', () => {
      expect(clamp(0, 1, 10)).to.equal(1)
    })

    it('clamp(11, 1, 10) returns 10 (just above the upper bound)', () => {
      // Fails with the suspected defect
      expect(clamp(11, 1, 10)).to.equal(10)
    })

    it('clamp(5, 5, 5) returns 5 (lower and upper bound are the same)', () => {
      expect(clamp(5, 5, 5)).to.equal(5)
    })
  })

  describe('clamp – negative tests', () => {
    it('clamp(NaN, 1, 10) returns NaN', () => {
      // Oracle: assumption. The JSDoc says nothing about NaN; there is no sensible number
      // to return, and the original lodash clamp returns NaN.
      expect(clamp(NaN, 1, 10)).to.be.NaN
    })
  })
})