//! function

//* function declaration
//* syntax
// function function_name() {
//?   // body
// }

//? call/ invoke
// function_name()

// x ->  f(x) -> y
// y = x + 1

// let x = 23;
// function greet() {
//   console.log("Hello World");
// }

// greet(); // ram
// greet(); // hari
// greet(); //
// greet(); //

//* function with input
//? parameter & argument
// function greet(user) {
//   console.log("Hello ", user);
// }

// greet("Ram"); // ram
// greet("Hari"); // hari

//* function with default parameter
// function greet(user = "Guest") {
//   console.log("Hello ", user); //
// }

// greet("Ram"); // ram
// const a = greet("Hari"); // hari
// console.log(a); //
// greet();

//* function with return type
function greet(user = "Guest") {
  // const message = "Hello " + user;
  // return message;
  return "Hello " + user;

  console.log(message); //! Hint: Unreachable code.
}

// const result = greet("Ram"); // ram
// console.log(result); //

// const res = greet("Hari"); // hari
// console.log(res);

//* function expression

// const addTwoNumbers = function (a = 0, b = 0) {
//   const sum = a + b;
//   return sum;
// };

const addTwoNumbers = function (a = 0, b = 0) {
  return a + b;
};

// const res = add(12, 3);
// console.log(res);
// console.log(addTwoNumbers(12, 3));

//* arrow function
// const add = (a = 0, b = 0) => {
//   return a + b;
// };

const add = (a = 0, b = 0) => a + b;
const addObj = (a = 0, b = 0) => ({ a, b });

// console.log(add(12, 5));
// console.log(addObj(12, 5));

//*
//todo: getFullName(object:{first_name , last_name}) => user_full_name

const getFullName = (user) => {
  // return user.first_name + " " + user.last_name;
  return `${user.first_name} ${user.last_name}`;
};

let user = {
  first_name: "John",
  last_name: "Doe",
};

// console.log(getFullName(user));
// console.log(
//   getFullName({
//     first_name: "John",
//     last_name: "Doe",
//   }),
// );

// getFullName(12);
// let x = 12;
// getFullName(x); // 12

//todo: totalSum(num_array) => return sum of array elements

const totalSum = (numbers) => {
  let sum = 0;
  for (let number of numbers) {
    // sum = sum + number;
    sum += number;
  }

  return sum;
};

// console.log(totalSum([1, 2, 3, 4]));

//* callback

const parent = (cb) => {
  // console.log(cb);
  console.log("parent");
  const square = cb(10); //
  console.log(square);
  // return cb(10);
};

const child = (num) => {
  console.log("child", Math.pow(num, 2));
  return num * num;
};

parent(child);
parent((num) => {
  return num * num;
});

// parent(function (num) {
//   return num * num * num;
// });

// parent((num) => {
//   return num * num * num;
// });

parent((num) => num * num * num);
// parent(child(20));
// console.log(child()); //

// 1.5 -> 2
// 1.5 -> ceil -> 2
// 1.1 -> ceil -> 2
// console.log(Math.ceil(1.1));
// console.log(Math.round(1.1));
// console.log(Math.floor(1.9));
// console.log(Math.round(1.9));

//* higher order function

const outer = () => {
  console.log("outer");

  const inner = () => {
    console.log("inner");
  };
  // inner();
  return inner;
};

const inner_func = outer();
inner_func();

//todo: IIFE

//todo: generator function
