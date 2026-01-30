let numbers = [10, 20, 30, 40, 50];

// Basic
numbers.push(60);
numbers.pop();
numbers.unshift(0);
numbers.shift();

// Looping arrays
numbers.forEach((n, i) => console.log("forEach:", i, n));

// map
let doubled = numbers.map(n => n * 2);

// filter
let filtered = numbers.filter(n => n > 25);

// reduce
let sum = numbers.reduce((acc, n) => acc + n, 0);

// find / findIndex
let found = numbers.find(n => n > 30);
let foundIndex = numbers.findIndex(n => n === 30);

// some / every
console.log(numbers.some(n => n > 40));
console.log(numbers.every(n => n > 5));

// includes / indexOf
console.log(numbers.includes(20));
console.log(numbers.indexOf(40));

// slice (non-mutating)
let sliced = numbers.slice(1, 3);

// splice (mutating)
numbers.splice(2, 1, 999);

// sort
let unsorted = [3, 1, 10, 5];
unsorted.sort((a, b) => a - b);

// reverse
unsorted.reverse();

// concat
let merged = numbers.concat(unsorted);

// flat
let nested = [1, [2, [3]]];
let flatArr = nested.flat(2);

// join
console.log(numbers.join("-"));

// fill
let filled = new Array(3).fill(0);

console.log({
  doubled, filtered, sum, found, foundIndex,
  sliced, merged, flatArr, filled
});



console.log(Array.isArray(numbers));
console.log(Number.isNaN("abc"));
console.log(isNaN("abc"));
console.log(Number.isInteger(10));
