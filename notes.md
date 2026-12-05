# Test results

## add:
    All our planned tests passed. Added ai tests and all of these passed as well.

    From terminal: 
--------------
npm test



  add
    add – Phase 1 planned tests (Test plan Table 4)
      ✔ add(2, 3) returns 5 (two integers)
      ✔ add(20000, 5000) returns 25000 (large values)
      ✔ add(0.1, 0.3) returns 0.4 (decimal values)
      ✔ add(2, 0.3) returns 2.3 (one decimal and one integer)
      ✔ add(0.01, 0.01) returns 0.02 (smallest possible price values)
      ✔ add(20000, 0.01) returns 20000.01 (small and large value)
      ✔ add(2, 0) returns 2 (one value is zero)
      ✔ add(0, 0) returns 0 (both values are zero)
      ✔ add(-1, 2) returns 1 (negative value)
      ✔ add(-1, -2) returns -3 (two negative values)

  add – AI-generated tests (Claude)
    documented behaviour (JSDoc example)
      ✔ add(6, 4) returns 10
    integers
      ✔ add(4, 6) equals add(6, 4) (order does not matter)
      ✔ add(-5, 5) returns 0 (opposite numbers cancel out)
      ✔ add(1000000, 2000000) returns 3000000 (large whole numbers)
    prices with decimals (store use)
      ✔ add(12.5, 0.99) is 13.49 (two typical prices)
      ✔ add(0.1, 0.2) is 0.3 within floating-point tolerance
      ✔ add(9999.99, 0.01) is 10000 (high price plus one cent)
      ✔ adding a cart of 0.99, 12.50 and 9999.99 step by step gives 10013.48
      ✔ add(-12.5, 12.5) returns 0 (a refund cancels a price)
    special numeric values
      ✔ add(NaN, 1) returns NaN
      ✔ add(Infinity, 1) returns Infinity
      ✔ add(Number.MAX_SAFE_INTEGER, 1) returns 9007199254740992
    missing arguments
      ✔ add(5) returns 5 (a missing addend does not change the total)
      ✔ add(undefined, 5) returns 5
      ✔ add() with no arguments returns 0
    input outside the documented contract (JSDoc says numbers only)
      ✔ add("6", "4") does not return the number 10, so price text must go through toNumber first


  26 passing (7ms)
-----------------

Findings:

10 planned passed, 16 AI passed

The AI added:
- JSDoc example
- Order doesn't matter
- Floating point error
- Highest test price + 1 cent
- several additions in a row
- special number values
- largest exact int
- missing arguments
- text instead of numbers

prompts for AI: 
"so in part 3 copilot should not see the copilot-instructions.md? is only a new chat sufficent or do I have to tell it not to inspect that instructions file?"
"can you write them? Do i have to use copilot?"

we did not think of any of these except floating point error.

## ceil

12 / 12 tests passed. This type of case came up when doing the tests: "ceil(0.1 + 0.2, 2). In JavaScript, 0.1 + 0.2 is really 0.30000000000000004. Strictly by the definition, rounding that up gives 0.31. But in the store, a customer whose items cost 0.10 € and 0.20 € expects to pay 0.30 €." Ceil will work now by making it 0.31, which is incorrect in the stores use of this function.


Terminal:
-----
  ceil
    ceil – JSDoc examples
      ✔ ceil(4.006) returns 5 (default precision 0)
      ✔ ceil(6.004, 2) returns 6.01
      ✔ ceil(6040, -2) returns 6100 (negative precision rounds to hundreds)
    ceil – boundary values
      ✔ ceil(5) returns 5 (a whole number is not changed)
      ✔ ceil(12.5, 2) returns 12.5 (a price with fewer than 2 decimals is not changed)
      ✔ ceil(0.99, 2) returns 0.99 (a price with exactly 2 decimals is not changed)
      ✔ ceil(12.501, 2) returns 12.51 (just above a cent rounds up)
      ✔ ceil(0.001, 2) returns 0.01 (smallest amount above zero rounds up to one cent)
    ceil – equivalence classes
      ✔ ceil(0, 2) returns 0 (zero)
      ✔ ceil(-4.5) returns -4 (negative numbers round toward positive infinity)
      ✔ ceil(1.23456, 4) returns 1.2346 (precision greater than 2)
    ceil – negative tests
      ✔ ceil(NaN) returns NaN
    ceil – store risk: floating-point cart totals
      ✔ ceil(0.1 + 0.2, 2) returns 0.31, so a 0.30 € cart could be charged 0.31 €


  39 passing (10ms)
  ------------------

## toNumber

26/26 tests passed. 
Store risks (not bugs, for the report):
- '' and '   ' give 0, so an empty price field becomes a free product.
The store must check isEmpty before toNumber.
- '12,50' gives NaN, so the front-end must convert the Finnish decimal comma first.
- '12.50 €' gives NaN.
- null gives 0.
- JSDoc does not say what an empty string should give (possible Minor: documentation gap).

Temrinal: 

  toNumber
    toNumber – JSDoc examples
      ✔ toNumber(3.2) returns 3.2
      ✔ toNumber(Number.MIN_VALUE) returns 5e-324
      ✔ toNumber(Infinity) returns Infinity
      ✔ toNumber('3.2') returns 3.2
    toNumber – normal store input (equivalence classes)
      ✔ toNumber('12.50') returns 12.5 (typical typed price)
      ✔ toNumber('  12.50  ') returns 12.5 (spaces around the value are trimmed)
      ✔ toNumber('-5') returns -5 (negative number as text)
      ✔ toNumber('1e3') returns 1000 (scientific notation is a valid number)
    toNumber – risky store input (negative tests, store risks)
      ✔ toNumber('') returns 0, so an empty price field would become a free product
      ✔ toNumber('   ') returns 0 (a field with only spaces also becomes 0)
      ✔ toNumber('12,50') returns NaN (Finnish decimal comma is not understood)
      ✔ toNumber('12.50 €') returns NaN (a currency sign breaks the conversion)
    toNumber – other non-string types
      ✔ toNumber(null) returns 0
      ✔ toNumber(undefined) returns NaN
      ✔ toNumber(true) returns 1
      ✔ toNumber(Symbol('price')) returns NaN (symbols cannot be numbers)
    toNumber – objects
      ✔ toNumber(new Number(5)) returns 5 (valueOf gives a number)
      ✔ toNumber(new Date(0)) returns 0 (valueOf gives the timestamp)
      ✔ toNumber({ valueOf: () => '12.50' }) returns 12.5 (valueOf gives text, then converted)
      ✔ toNumber([5]) returns 5 (an array becomes the text "5")
      ✔ toNumber({}) returns NaN (becomes the text "[object Object]")
    toNumber – special string formats
      ✔ toNumber('0b101') returns 5 (binary)
      ✔ toNumber('0o17') returns 15 (octal)
      ✔ toNumber('0x1A') returns 26 (unsigned hexadecimal)
      ✔ toNumber('-0x1A') returns NaN (signed hexadecimal is rejected)
      ✔ toNumber('0b102') returns NaN (2 is not a binary digit)


## clamp

5 / 10 test succeeded. 

Terminal:

  clamp
    clamp – JSDoc examples
      ✔ clamp(-10, -5, 5) returns -5 (value below the range is raised to lower)
      1) clamp(10, -5, 5) returns 5 (value above the range is lowered to upper)
    clamp – equivalence classes
      2) clamp(3, 1, 10) returns 3 (a quantity inside the range is not changed)
      3) clamp(4.5, 1, 10) returns 4.5 (clamp does not round decimals)
    clamp – boundary values
      ✔ clamp(1, 1, 10) returns 1 (exactly the lower bound)
      4) clamp(10, 1, 10) returns 10 (exactly the upper bound)
      ✔ clamp(0, 1, 10) returns 1 (just below the lower bound)
      5) clamp(11, 1, 10) returns 10 (just above the upper bound)
      ✔ clamp(5, 5, 5) returns 5 (lower and upper bound are the same)
    clamp – negative tests
      ✔ clamp(NaN, 1, 10) returns NaN

"



Critical: in the store, clamp keeps a cart quantity in range, so every
chosen quantity would become the minimum (e.g. 1). This gives a wrong amount of money.

Priority:
P1 (proposed; to be confirmed by the developers)

Expected result:
- clamp(10, -5, 5) returns 5 (JSDoc @example)
- clamp(3, 1, 10) returns 3: a value inside the range is not changed
- clamp(10, 1, 10) returns 10: the upper bound is inclusive
- clamp(11, 1, 10) returns 10, clamp(4.5, 1, 10) returns 4.5
Source: JSDoc of src/clamp.js and the definition of clamping to an inclusive range.

Actual result:
- clamp(10, -5, 5) returns -5
- clamp(3, 1, 10), clamp(10, 1, 10), clamp(11, 1, 10) and clamp(4.5, 1, 10) all return 1
5 of 10 tests in test/clamp.test.js fail.

Probable cause:
The two comparisons inside the function appear reversed:
`number >= upper ? number : upper` and `number <= lower ? number : lower`,
where `number <= upper` and `number >= lower` would be expected. Note that the first JSDoc
example, clamp(-10, -5, 5) = -5, still passes by coincidence.

## chunk

Terminal: 
---
  chunk
    chunk – JSDoc examples
      1) chunk(['a', 'b', 'c', 'd'], 2) returns [['a', 'b'], ['c', 'd']]
      2) chunk(['a', 'b', 'c', 'd'], 3) returns [['a', 'b', 'c'], ['d']] (last chunk holds the rest)
      3) chunk(['a', 'b', 'c']) returns [['a'], ['b'], ['c']] (default size is 1)
    chunk – boundary values
      4) chunk([1, 2, 3, 4, 5], 2) returns [[1, 2], [3, 4], [5]] (partly full last page)
      ✔ chunk([1, 2, 3], 3) returns [[1, 2, 3]] (size equals the list length)
      5) chunk([1, 2, 3], 10) returns [[1, 2, 3]] (size larger than the list)
      ✔ chunk([], 2) returns [] (no products)
      ✔ chunk([1, 2, 3], 0) returns [] (size 0)
    chunk – negative tests
      ✔ chunk([1, 2, 3], -1) returns [] (negative size)
      ✔ chunk(null, 2) returns [] (no list)
      6) chunk([1, 2, 3, 4], 2.7) returns [[1, 2], [3, 4]] (decimal size is cut to 2)
    chunk – store paging: 25 products, 10 per page
      ✔ returns 3 pages
      7) page 1 has products 1–10, page 2 has 11–20 and page 3 has 21–25
-----

Major: in the store, chunk splits search results into pages. Only the last page's
products are shown (as page 1), and the other pages are empty.

Priority:
P1

Expected result:
[['a', 'b'], ['c', 'd']] (JSDoc @example)

Actual result: [['c', 'd'], undefined]
Also: chunk(['a', 'b', 'c']) returns [['c'], undefined, undefined]; 25 products with
10 per page give [[21..25, ...], undefined, undefined]. The number of pages is correct,
only their content is wrong. 7 of 13 tests in test/chunk.test.js fail
(some failures are also affected by the separate slice defect, see the slice issue).

Probable cause:
inside the loop, `result[resIndex] = slice(...)`, but the index is never
increased (`result[resIndex++]` would be expected), so every chunk overwrites the first slot.