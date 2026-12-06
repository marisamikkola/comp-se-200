# Test results

## reduce

All 19/19 test passed.

Terminal:

```
    reduce - documented behaviour (JSDoc examples)
      √ sums [1, 2] with initial value 0 and returns 3
      √ groups keys by value for an object collection
    reduce - cart totals (store use, Scenario 2)
      √ calculates the total of a normal cart
      √ returns 0 for an empty cart
      √ handles a cart with one item
      √ handles a cart with many small-price items
    reduce - initial value (accumulator) rules
      √ uses the first element as the start when no initial value is given
      √ returns the only element without calling the iteratee for one element and no initial value
      √ returns undefined for an empty array and no initial value
      √ returns the initial value for an empty array
      √ treats an explicit undefined initial value as given
    reduce - iteratee arguments and order
      √ calls the iteratee with (accumulator, value, index, collection) in order
      √ passes object keys as the third iteratee argument
      √ adds up the values of an object collection
      √ does not change the original array
    reduce - negative tests (outside the documented contract)
      √ returns the initial value when the collection is null
      √ returns the initial value when the collection is undefined
      √ passes on an error thrown inside the iteratee
      √ throws a TypeError when the iteratee is not a function


  19 passing (10ms)
  ```

  ## filter

  13/18 tests passed.

  Terminal:

  ```
  filter - documented behaviour (JSDoc example)
      √ returns only the active users
      √ calls the predicate with (value, index, array)
    filter - returned array
      √ keeps all items when every item matches
      √ keeps the original order and duplicate values
      √ returns a new array and does not change the original
      √ uses truthy and falsy values of the predicate, not only true and false
    filter - no matches and empty input (KNOWN BUG: returns [[]])
      1) returns an empty array when no item matches
      2) returns an empty array for an empty input array
      3) returns an empty array when the input is null
      4) returns an empty array when the input is undefined
    filter - store use: searching and filtering products (Scenario 1)
      √ filters by category
      √ filters by price range, including both boundary prices
      √ filters by producer
      √ combines two filters (category and price)
      5) returns an empty list when no product matches the search (KNOWN BUG: returns [[]])
    filter - negative tests
      √ passes on an error thrown inside the predicate
      √ throws a TypeError when the predicate is not a function
      √ does not call the predicate for an empty array


  13 passing (11ms)
  5 failing
```

  Failing tests:

- no item matches: expected [], actual result [[]] 
- empty input array: expected [], actual result [[]] 
- input is null: expected [], actual result [[]] 
- input is undefined: expected [], actual result [[]] 
- no product matches the search: expected [], actual result [[]]

Filter returns [[]] instead of [] when nothing matches.
Cause: const result [[]] on line 28 of src/filter.js. 
Impact: A search with no results would give the front end one product that is an empty array.
Priority: P2

## isEmpty

All 27/27 tests passed.

Terminal:

```
    isEmpty - documented behaviour (JSDoc examples)
      √ returns true for null
      √ returns true for the boolean true
      √ returns true for the number 1
      √ returns false for a non-empty array and a non-empty string
      √ returns false for an object with an own property
    isEmpty - missing values
      √ returns true for undefined
      √ returns true when no argument is given
    isEmpty - arrays and strings
      √ returns true for an empty array
      √ returns false for an array with one element
      √ returns false for an array whose only element is undefined
      √ returns true for an empty string
      √ returns false for a one-character string
      √ returns false for a string that has only spaces
    isEmpty - objects, maps and sets
      √ returns true for an empty object
      √ returns false for an object whose value is undefined
      √ returns true for an object that only has an inherited property
      √ returns true for an empty Map and false for a Map with one entry
      √ returns true for an empty Set and false for a Set with one value
    isEmpty - other array-like values
      √ handles the arguments object
      √ handles buffers
      √ handles typed arrays
    isEmpty - numbers and booleans (risk for price checks)
      √ returns true for every number, including 0 and a normal price
      √ returns true for NaN and false-valued booleans
    isEmpty - store use: mandatory and optional product fields (Scenario 3)
      √ detects a missing product name (mandatory field)
      √ detects a missing producer (mandatory field) when it is null or undefined
      √ detects optional fields left blank, such as an empty contents list
      √ detects an empty product object and a filled one


  27 passing (9ms)
  ```

Notes: A price can't be checked with isEmpty. The JSDoc says that isEmpty(1) returns true, and so it does with other numbers. Therefore it can't be used for prices. Another possible risk is that a name of only spaces returns false, so a producer could save a product with blank name.

## defaultTo

16/18 tests passed.

Terminal:

```
    defaultTo - documented behaviour (JSDoc examples)
      √ returns the value when it is given
      √ returns the default value when the value is undefined
      √ returns the default value when the value is null
    defaultTo - NaN (KNOWN BUG: NaN is returned instead of the default)
      1) returns the default value when the value is NaN
      2) replaces a failed price conversion (NaN) with the default price 0
    defaultTo - values that must be kept
      √ keeps 0 as a real value
      √ keeps an empty string as a real value
      √ keeps false as a real value
      √ keeps a negative number
      √ does not change the type of the value
    defaultTo - objects and other default values
      √ returns the same array or object, not a copy
      √ returns the same default object that was given
      √ returns undefined when no default is given and the value is missing
      √ returns null as the default value when null is the chosen default
    defaultTo - store use: optional product fields left blank (Scenario 3)
      √ fills a missing category with a default text
      √ keeps a category that the producer entered
      √ does not fill a blank category that is an empty string
      √ keeps a price of 0.00 and does not replace it


  16 passing (7ms)
  2 failing
```

Failing tests:

-  expected: returns the default value (10) when the value is NaN. Result: NaN not replaced with default.
- expected: replaces a failed price conversion (NaN) with the default price 0. Result: NaN not replaced with default.

Cause: line 20 of src/defaultTo.js is `value == null ? defaultValue : value`.
This only catches null and undefined. The JSDoc says NaN should also give
the default value.
This could cause that in the store, a failed price conversion (NaN) would not be
replaced by the default and could reach the cart total.
Priority: P2

## upperFirst

9/9 planned tests passed, 25/25 AI-generated tests passed.

Terminal:

```
  upperFirst - store use: converting the first character to uppercase
    √ converts the first lowercase letter to uppercase
    √ keeps a string with only uppercase letters unchanged
    √ converts only the first character when the word contains an uppercase letter inside
    √ preserves multiple uppercase letters within the word
    √ converts a string containing only one lowercase letter
    √ keeps a string containing only one uppercase letter unchanged
    √ keeps a string that already starts with an uppercase letter unchanged
    √ returns an empty string when the input is empty
    √ keeps a string starting with a number unchanged

  upperFirst - AI-generated tests (Claude)
    documented behaviour (JSDoc examples)
      √ upperFirst('fred') returns 'Fred'
      √ upperFirst('FRED') returns 'FRED'
    only the first character changes
      √ does not change the rest of the string
      √ does not capitalise the second word
      √ keeps a one-character string working in both directions
      √ gives the same result when it is applied twice
      √ returns a string with the same length for a normal word
    first character is not a letter
      √ leaves a string that starts with a digit unchanged
      √ leaves a string that starts with a space unchanged
      √ leaves a string that starts with a new line unchanged
      √ leaves a string that starts with punctuation unchanged
    special letters and unicode
      √ capitalises Finnish letters ä, ö and å
      √ capitalises an accented letter such as é and ñ
      √ keeps an emoji at the start of the string whole
      √ capitalises a letter written with a combining accent as one character
      √ turns 'ß' into 'SS', so the string gets longer
    empty and missing input
      √ returns an empty string for an empty string
      √ returns an empty string for undefined and when no argument is given
      √ returns an empty string for null
    store use: product description rules (Scenario 3)
      √ capitalises the first word of a product description
      √ can be used to detect a description that starts with a lower-case letter
      √ does not capitalise the start of a second sentence
      √ handles a very long description
    negative tests (outside the documented contract)
      √ throws a TypeError for a number (JSDoc says the input must be a string)
      √ throws a TypeError for an object

```

Notes: A possible risk for the store is that a string starting with a space is not capitalized. Second possible risk is that only the first character of the whole text is capitalized. The text may include multiple sentences, but only the very first character will be capitalized.
