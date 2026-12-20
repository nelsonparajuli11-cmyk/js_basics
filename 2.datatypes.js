//* datatypes

//? 1. number
let a = 12;
let b = 12.45;
//? 2. string
// let d = 'hello'  // ''
let c = "hello world ${2+2}";
console.log(c);
//! template literal  -> ``
// let e = `hello world ${2 + 2}`;
let userName = "john";
userName = "Ram";
let e = `hello ${userName}`; // hello  Ram
console.log(e);

//? 3. boolean
let f = true;
let g = false;

//? 4. undefined
let h;
console.log(h);

//? 5. null
let i = null;
console.log(i);

//? 6. bigint
// console.log(Number.MAX_SAFE_INTEGER); //
// console.log(Number.MIN_SAFE_INTEGER); //

let j = 9007199254740991n;
let k = BigInt(12);
console.log(k);
console.log(9007199254740991n + 1n); //
console.log(9007199254740991n + 2n);
console.log(9007199254740991n + 3n);
console.log(9007199254740991n + 4n);

//? 7. symbol
let l = Symbol("id");
let m = Symbol("id");

console.log(l);
console.log(m);
console.log(l === m);

//! non primitive datatype
//? 1. array
//? 2. object
//? 3. function

//* undefined & not-defined

let n;
console.log(n);

console.log(o); //! ReferenceError: o is not defined

// todo: truthy & falsy values
