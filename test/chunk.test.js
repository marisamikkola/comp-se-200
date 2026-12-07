import { expect } from 'chai'
import chunk from '../src/chunk.js'

// Test cases designed together with Claude (AI-assisted), reviewed by Matias.
// Store use (test plan 2.1.1): splits search results into pages.
// Oracle: the JSDoc in src/chunk.js (groups of `size`, the final chunk holds the remaining
// elements, size defaults to 1) and toInteger's JSDoc (decimals are cut to whole numbers).
// Empty results for empty lists and sizes below 1 are an assumption: no other answer is
// sensible, and the original lodash chunk returns [].
// chunk imports slice and toInteger from src/. Both were compared with original lodash and
// look unchanged, so failures here are attributed to chunk itself.
//
// Suspected defect: inside the loop, the result index is never increased
// (`result[resIndex] = ...` instead of `result[resIndex++] = ...`), so every chunk overwrites
// the first slot. Tests marked "fails with the suspected defect" are expected to FAIL.
// Their expected values must NOT be changed. Defect report: GitHub Issue #9 #10.

// 25 made-up products with ids 1..25
const products = Array.from({ length: 25 }, (_, i) => i + 1)

describe('chunk', () => {
  describe('chunk – JSDoc examples', () => {
    it("[#10] chunk(['a', 'b', 'c', 'd'], 2) returns [['a', 'b'], ['c', 'd']]", () => {
      // Fails with the suspected defect
      expect(chunk(['a', 'b', 'c', 'd'], 2)).to.deep.equal([['a', 'b'], ['c', 'd']])
    })

    it("[#10] [#11] chunk(['a', 'b', 'c', 'd'], 3) returns [['a', 'b', 'c'], ['d']] (last chunk holds the rest)", () => {
      // Fails with the suspected defect
      expect(chunk(['a', 'b', 'c', 'd'], 3)).to.deep.equal([['a', 'b', 'c'], ['d']])
    })

    it("[#10] chunk(['a', 'b', 'c']) returns [['a'], ['b'], ['c']] (default size is 1)", () => {
      // Fails with the suspected defect
      expect(chunk(['a', 'b', 'c'])).to.deep.equal([['a'], ['b'], ['c']])
    })
  })

  describe('chunk – boundary values', () => {
    it('[#10] [#11] chunk([1, 2, 3, 4, 5], 2) returns [[1, 2], [3, 4], [5]] (partly full last page)', () => {
      // Fails with the suspected defect
      expect(chunk([1, 2, 3, 4, 5], 2)).to.deep.equal([[1, 2], [3, 4], [5]])
    })

    it('chunk([1, 2, 3], 3) returns [[1, 2, 3]] (size equals the list length)', () => {
      expect(chunk([1, 2, 3], 3)).to.deep.equal([[1, 2, 3]])
    })

    it('[#11] chunk([1, 2, 3], 10) returns [[1, 2, 3]] (size larger than the list)', () => {
      expect(chunk([1, 2, 3], 10)).to.deep.equal([[1, 2, 3]])
    })

    it('chunk([], 2) returns [] (no products)', () => {
      expect(chunk([], 2)).to.deep.equal([])
    })

    it('chunk([1, 2, 3], 0) returns [] (size 0)', () => {
      expect(chunk([1, 2, 3], 0)).to.deep.equal([])
    })
  })

  describe('chunk – negative tests', () => {
    it('chunk([1, 2, 3], -1) returns [] (negative size)', () => {
      expect(chunk([1, 2, 3], -1)).to.deep.equal([])
    })

    it('chunk(null, 2) returns [] (no list)', () => {
      expect(chunk(null, 2)).to.deep.equal([])
    })

    it('[#10] chunk([1, 2, 3, 4], 2.7) returns [[1, 2], [3, 4]] (decimal size is cut to 2)', () => {
      // Oracle: toInteger JSDoc (toInteger(3.2) = 3). Fails with the suspected defect.
      expect(chunk([1, 2, 3, 4], 2.7)).to.deep.equal([[1, 2], [3, 4]])
    })
  })

  describe('chunk – store paging: 25 products, 10 per page', () => {
    it('returns 3 pages', () => {
      // Passes even with the suspected defect: the number of pages is right, only their
      // content is wrong. Shows that checking only the page count would miss the defect.
      expect(chunk(products, 10)).to.have.lengthOf(3)
    })

    it('[#10] [#11] page 1 has products 1–10, page 2 has 11–20 and page 3 has 21–25', () => {
      // Fails with the suspected defect
      const pages = chunk(products, 10)
      expect(pages).to.deep.equal([
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        [21, 22, 23, 24, 25]
      ])
    })
  })
})