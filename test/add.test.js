import { expect } from 'chai'
import add from '../src/add.js'

describe('add', () => {
  it('add(6, 4) returns 10 (JSDoc example)', () => {
    expect(add(6, 4)).to.equal(10)
  })
})
