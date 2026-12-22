//! array

// numbers , 1-10

// user ={}

//? array constructor
// const arr = new Array();

//? array literal
const numbers = [12, 34, 65, 56, 34];

let first_el = numbers[0];
console.log(first_el);
// let last_el = numbers[3];
// console.log("last el:", last_el);

//! length
// array_name.length ->
console.log("length", numbers.length);

let last_el = numbers[numbers.length - 1];
console.log("last el:", last_el);

//* adding new element
//? from last index
//! array_name.push(elements)
// numbers.push(100);
// numbers.push(10, 14, 100);

//? from 0 index
//! array_name.unshift(elements)
numbers.unshift(10, 54);

//* removing elements
//? form last index
//! array_name.pop()

// const poppedEl = numbers.pop();
// console.log(poppedEl);

//? form 0 index
//! array_name.shift()
// console.log(numbers);
const f_el = numbers.shift();
// console.log(f_el);

console.log(numbers);

//* searching

//? includes -> return : boolean
console.log(numbers.includes(60));
console.log(numbers.includes(65));

//? indexOf
console.log(numbers.indexOf(34)); //
console.log(numbers.indexOf(30)); //

//? lastIndexOf
console.log(numbers.lastIndexOf(34));

//todo: splice()

let users = [
  {
    _id: 1,
    name: "John Doe",
    email: "john@gmail.com",
  },
  {
    _id: 2,
    name: "Ram Doe",
    email: "ram@gmail.com",
  },
];

//*
// console.log(users[1].email);
// console.log(users[1]["name"]);

let n = [12, 34, 655, 67, 8];

// n.splice(start_index,delete_count,item1,item2....itemN)
n.splice(2, 2, 378, 65, 567); // [655, 67]
console.log(n);
