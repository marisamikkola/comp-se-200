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

All tests passed. This type of case came up: "ceil(0.1 + 0.2, 2). In JavaScript, 0.1 + 0.2 is really 0.30000000000000004. Strictly by the definition, rounding that up gives 0.31. But in the store, a customer whose items cost 0.10 € and 0.20 € expects to pay 0.30 €." Ceil will work now by making it 0.31, which is incorrect in the stores use of this function.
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



