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