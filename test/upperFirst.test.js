import { expect } from 'chai'
import upperFirst from '../src/upperFirst.js'

// These test cases are the planned test cases from the phase 1 test plan. 

describe('upperFirst - store use: converting the first character to uppercase', () => {
    // Oracle for the seven first cases: JSDoc and examples
  it('converts the first lowercase letter to uppercase', () => {
    const result = upperFirst('testing')
    expect(result).to.equal('Testing')
  })

  it('keeps a string with only uppercase letters unchanged', () => {
    const result = upperFirst('TESTING')
    expect(result).to.equal('TESTING')
  })

  it('converts only the first character when the word contains an uppercase letter inside', () => {
    const result = upperFirst('testinG')
    expect(result).to.equal('TestinG')
  })

  it('preserves multiple uppercase letters within the word', () => {
    const result = upperFirst('teSTing')
    expect(result).to.equal('TeSTing')
  })

  it('converts a string containing only one lowercase letter', () => {
    const result = upperFirst('t')
    expect(result).to.equal('T')
  })

  it('keeps a string containing only one uppercase letter unchanged', () => {
    const result = upperFirst('T')
    expect(result).to.equal('T')
  })

  it('keeps a string that already starts with an uppercase letter unchanged', () => {
    const result = upperFirst('Testing')
    expect(result).to.equal('Testing')
  })

  it('returns an empty string when the input is empty', () => {
    // Oracle: assumption that when there is nothing to convert, nothing will be converted.
    const result = upperFirst('')
    expect(result).to.equal('')
  })

  it('keeps a string starting with a number unchanged', () => {
    //Oracle: assumption that when the string starts with a number, nothing is changed.
    const result = upperFirst('1testing')
    expect(result).to.equal('1testing')
  })
})