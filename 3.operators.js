//! operators

//? arithmetic op.
//* +, - , * , / , % , **
let a = 10;
let b = 20;
// console.log(a + b); // 30
let sum = a + b;
// console.log(13 / 3); //
// console.log(13 % 3); //
// console.log(2 ** 3); // 8
// console.log(Math.pow(2, 3));

//? assignment
//* = , += , -= , *=
let c = 12;
let d = 10;
c += 10; // c = c + 10;
c += d; // c = c + d; // d = c + d => d += c
c -= 2;
c %= 2;

// console.log(c);

//? comparison op.
//*  == , === , != , !== , < , > , <=, >=
// return boolean
let e = 10;
let f = "10";

// console.log(e == f); //
// console.log(e === f);

//? logical
//* AND ( && ) , OR ( || ) , not ( ! )

// console.log(true && true);
// let age = 18;
let hasLicense = false;
// console.log(age >= 18 && hasLicense);
// console.log(age >= 18 || hasLicense);
// console.log(!false);
// console.log(!!false);

//? unary
//* increment  ++ -> +1
// let x = 10;
let x = 45;
//? post
// console.log(x++); //10   -> x = 11
// console.log(x++); //11  -> x =12
// console.log(x++); //12  -> x =13
// console.log(x); // 13  -> x = 13

//? pre
// console.log(++x); // -> x = 14  -> print 14
// console.log(++x);
// console.log(++x);
// console.log(x);
//*  decrement --

//? ternary
//*const result =  condition ? expIfTrue : expIfFalse

let age = 17;
// let result;

// if (age >= 18) {
//      console.log("can vote");
//   result = "can vote";
// } else {
//      console.log("can not vote");
//   result = "can not vote";
// }
// console.log(result);

let res = age >= 18 ? "can vote" : "can not vote";
//
// console.log(res);

//todo: type conversion , nullish coalescing ( ?? ) , typeof , string operator
//? implicit & explicit type conversion / coercion

//? Number() , String() , Boolean()
// console.log(Boolean("abc")); // true
// console.log(Boolean(1)); // true
// console.log(Boolean(0)); // false
// let z = 0;

//! falsy value : 0 , -0 , "" , false , null , undefined , NaN
// let z = "10";
// console.log(Boolean(NaN));
// console.log(12 - "10"); // 2
// console.log(10 + "10");
// if (z) {
//   console.log("can vote");
// }

// console.log(typeof z); // number

let userName = undefined;
console.log(typeof userName); //

userName = 123;
console.log(typeof userName); // number
console.log(userName); // 123
userName = 456;
console.log(typeof userName); // number
console.log(userName); // 456

// let user = userName ? userName : "Guest";
let user = userName ?? "Guest";

console.log(user);
console.log(typeof user);
