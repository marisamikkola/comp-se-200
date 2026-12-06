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

// Below the AI generated tests. 

describe('upperFirst - AI-generated tests (Claude)', () => {
  describe('documented behaviour (JSDoc examples)', () => {
    it("upperFirst('fred') returns 'Fred'", () => {
      // Oracle: JSDoc @example in src/upperFirst.js
      expect(upperFirst('fred')).to.equal('Fred')
    })

    it("upperFirst('FRED') returns 'FRED'", () => {
      // Oracle: JSDoc @example in src/upperFirst.js
      expect(upperFirst('FRED')).to.equal('FRED')
    })
  })

  describe('only the first character changes', () => {
    it('does not change the rest of the string', () => {
      // Oracle: JSDoc (converts the first character only; 'FRED' stays 'FRED')
      expect(upperFirst('hELLO wORLD')).to.equal('HELLO wORLD')
    })

    it('does not capitalise the second word', () => {
      // Oracle: JSDoc (first character of the string only)
      expect(upperFirst('fresh milk')).to.equal('Fresh milk')
    })

    it('keeps a one-character string working in both directions', () => {
      // Oracle: JSDoc; boundary where the string has no trailing part
      expect(upperFirst('a')).to.equal('A')
      expect(upperFirst('A')).to.equal('A')
    })

    it('gives the same result when it is applied twice', () => {
      // Oracle: logic (an upper-case first letter stays upper case)
      expect(upperFirst(upperFirst('cheese'))).to.equal('Cheese')
    })

    it('returns a string with the same length for a normal word', () => {
      // Oracle: logic (one letter is replaced by one letter)
      const result = upperFirst('cheese')
      expect(result).to.be.a('string')
      expect(result).to.have.lengthOf('cheese'.length)
    })
  })

  describe('first character is not a letter', () => {
    it('leaves a string that starts with a digit unchanged', () => {
      // Oracle: JavaScript toUpperCase rules (digits have no upper case)
      expect(upperFirst('1abc')).to.equal('1abc')
    })

    it('leaves a string that starts with a space unchanged', () => {
      // Oracle: JavaScript toUpperCase rules. Risk for the store: the first
      // character is the space, so the first word is not capitalised.
      expect(upperFirst(' fred')).to.equal(' fred')
    })

    it('leaves a string that starts with a new line unchanged', () => {
      // Oracle: JavaScript toUpperCase rules
      expect(upperFirst('\nabc')).to.equal('\nabc')
    })

    it('leaves a string that starts with punctuation unchanged', () => {
      // Oracle: JavaScript toUpperCase rules
      expect(upperFirst('"fresh" milk')).to.equal('"fresh" milk')
    })
  })

  describe('special letters and unicode', () => {
    it('capitalises Finnish letters ä, ö and å', () => {
      // Oracle: JavaScript toUpperCase rules (store producers may use Finnish names)
      expect(upperFirst('äiti')).to.equal('Äiti')
      expect(upperFirst('öljy')).to.equal('Öljy')
      expect(upperFirst('å')).to.equal('Å')
    })

    it('capitalises an accented letter such as é and ñ', () => {
      // Oracle: JavaScript toUpperCase rules
      expect(upperFirst('éclair')).to.equal('Éclair')
      expect(upperFirst('ñandú')).to.equal('Ñandú')
    })

    it('keeps an emoji at the start of the string whole', () => {
      // Oracle: logic (an emoji has no upper case and must not be split)
      expect(upperFirst('😀abc')).to.equal('😀abc')
    })

    it('capitalises a letter written with a combining accent as one character', () => {
      // Oracle: logic (letter + combining mark is one visible character)
      expect(upperFirst('e\u0301clair')).to.equal('E\u0301clair')
    })

    it("turns 'ß' into 'SS', so the string gets longer", () => {
      // Oracle: JavaScript toUpperCase rules ('ß'.toUpperCase() is 'SS')
      expect(upperFirst('ßa')).to.equal('SSa')
    })
  })

  describe('empty and missing input', () => {
    it('returns an empty string for an empty string', () => {
      // Oracle: JSDoc (default value of the parameter is an empty string)
      expect(upperFirst('')).to.equal('')
    })

    it('returns an empty string for undefined and when no argument is given', () => {
      // Oracle: JSDoc ([string=''])
      expect(upperFirst(undefined)).to.equal('')
      expect(upperFirst()).to.equal('')
    })

    it('returns an empty string for null', () => {
      // Oracle: assumption; a missing value should give an empty string, not an error
      expect(upperFirst(null)).to.equal('')
    })
  })

  describe('store use: product description rules (Scenario 3)', () => {
    it('capitalises the first word of a product description', () => {
      // Oracle: by hand
      expect(upperFirst('organic cheese from our farm.')).to.equal('Organic cheese from our farm.')
    })

    it('can be used to detect a description that starts with a lower-case letter', () => {
      // Oracle: by hand; the text is valid when upperFirst does not change it
      expect(upperFirst('Cheese') === 'Cheese').to.equal(true)
      expect(upperFirst('cheese') === 'cheese').to.equal(false)
    })

    it('does not capitalise the start of a second sentence', () => {
      // Oracle: JSDoc (first character of the string only). Risk for the store:
      // the rule "every sentence starts with a capital letter" needs extra code.
      expect(upperFirst('tasty cheese. aged for a year.')).to.equal('Tasty cheese. aged for a year.')
    })

    it('handles a very long description', () => {
      // Oracle: logic (only the first character changes, the length stays the same)
      const text = 'a' + 'b'.repeat(10000)
      const result = upperFirst(text)
      expect(result[0]).to.equal('A')
      expect(result).to.have.lengthOf(text.length)
    })
  })

  describe('negative tests (outside the documented contract)', () => {
    it('throws a TypeError for a number (JSDoc says the input must be a string)', () => {
      // Oracle: observed behaviour, not documented. The JSDoc only allows strings,
      // and this library throws for a number. Risk for the store: a numeric value
      // must be converted to text before it is passed in.
      expect(() => upperFirst(123)).to.throw(TypeError)
    })

    it('throws a TypeError for an object', () => {
      // Oracle: observed behaviour, not documented (same reason as above)
      expect(() => upperFirst({})).to.throw(TypeError)
    })
  })
})