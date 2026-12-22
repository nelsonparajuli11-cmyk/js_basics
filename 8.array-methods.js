//! array methods

// let numbers = [12, 34, 54, 6];
// let double = [];

//* forEach
//? array_name.forEach(callback)
// const callback = (value, index, array) => {
//   console.log(value, index, array);
//   numbers[index] = value * 2;
//   double[index] = value * 2;
// };
// const result = numbers.forEach(callback);
// numbers.forEach((v, index) => {
//   console.log(index);
// });
// console.log(result);
// console.log(numbers);
// console.log(double);

//* map
//? array_name.map(callback) =>  return new array
// transformation

// const double = numbers.map((v) => {
//   return v * 2;
//   //   return "x";
// });
// console.log(numbers);
// console.log(double);

// const users = [
//   {
//     _id: 1,
//     full_name: "Aaditya Chaudhary",
//     email: "aaditya@gmail.com",
//     password: "1234",
//   },
//   {
//     _id: 2,
//     full_name: "Aayush Gupta",
//     email: "aayush@gmail.com",
//     password: "1234",
//   },
//   {
//     _id: 3,
//     full_name: "Nelson Parajuli",
//     email: "nelson@gmail.com",
//     password: "1234",
//   },
// ];

// emails => ["aaditya@gmail.com","aayush@gmail.com","nelson@gmail.com"]
// const emails = users.map((user) => {
//   return user.email;
// });
// const names = users.map((user) => user.full_name);

// console.log(emails);
// console.log(names);

//* filter
//? array_name.filter(callback) => returns new array
// let numbers = [12, 34, 7, 54, 6, 31];

// const even_numbers = numbers.filter((number, i) => {
//   if (number % 2 === 0) {
//     //? return i; // boolean
//     return true;
//   } else {
//     return false;
//   }
// });

// const even_numbers = numbers.filter((number, i) => {
//   return number % 2 === 0;
// });

// const even_numbers = numbers.filter((number) => number % 2 === 0);
// const odd_numbers = numbers.filter((number) => number % 2 !== 0);
// console.log(even_numbers);
// console.log(odd_numbers);

//* reduce
// array_name.reduce(callback,initial_value)
// let numbers = [12, 34, 7, 54, 6, 31];
// 12
// 12+34 = 46
// 46 + 7 = 53
// const total_sum = numbers.reduce((acc, number) => {
//   return acc + number;
// }, 0);

// console.log(total_sum); //
//todo: filter , reduce , find

//* findIndex

let numbers = [12, 34, 70, 54, 60, 31];

//* every
console.log(numbers.every((val) => val >= 10));
//* some
console.log(numbers.some((val) => val <= 10));

//
const products = [
  {
    _id: 1,
    name: "product 1",
    category: "furniture",
  },
  {
    _id: 2,
    name: "product 2",
    category: "electronics",
  },
  {
    _id: 3,
    name: "product 3",
    category: "hardware",
  },
  {
    _id: 4,
    name: "product 4",
    category: "electronics",
  },
  {
    _id: 5,
    name: "product 5",
    category: "furniture",
  },
  {
    _id: 6,
    name: "product 6",
    category: "cloths",
  },
];

// { furniture:2,electronics:2 , hardware:1 }
// { furniture:[{},{}],electronics:[{},{}] , hardware:[{}] }

const product_count = products.reduce((acc, product) => {
  if (!acc[product.category]) {
    acc[product.category] = [];
    // acc[product.category] = 0;
  }
  acc[product.category].push(product);
  // acc[product.category] += 1
  return acc;
}, {});

// console.log(product_count);

const students = [
  {
    _id: 1,
    full_name: "Aaditya Chaudhary",
    email: "aaditya@gmail.com",
    password: "1234",
    marks: [35, 50, 67, 89, 56],
  },
  {
    _id: 2,
    full_name: "Aayush Gupta",
    email: "aayush@gmail.com",
    password: "1234",
    marks: [53, 50, 76, 89, 65],
  },
  {
    _id: 3,
    full_name: "Nelson Parajuli",
    email: "nelson@gmail.com",
    password: "1234",
    marks: [60, 80, 76, 89, 60],
  },
  {
    _id: 4,
    full_name: "Raju Khanal",
    email: "raju@gmail.com",
    password: "1234",
    marks: [70, 30, 76, 78, 60],
  },
  {
    _id: 5,
    full_name: "Roshit Thapa",
    email: "roshit@gmail.com",
    password: "1234",
    marks: [30, 20, 26, 28, 40],
  },
];

// expected output: ["Nelson Parajuli","Raju Khanal","Roshit Thapa"]  => passed students name only
// cutoff ->  avg >= 40 => pass

const stu_with_avg = students.map((student) => {
  const avg =
    student.marks.reduce((acc, mark) => acc + mark, 0) / student.marks.length;

  student.avg = avg;

  return student;
});
// console.log(stu_with_avg); //

const passed_stu = stu_with_avg.filter((stu) => stu.avg >= 40);
// console.log(passed_stu);

// const passed = passed_stu.map((stu) => stu.full_name);
// console.log(passed);

// const passed = students
//   .map((student) => {
//     const avg =
//       student.marks.reduce((acc, mark) => acc + mark, 0) / student.marks.length;

//     student.avg = avg;

//     return student;
//   })
//   .filter((stu) => stu.avg >= 40)
//   .map((stu) => stu.full_name);

// console.log(passed);

//? ES6
//! let const
//! template literal
//! arrow function
//! map ,filter,reduce
//todo: class
//todo: promise
//todo: es Module: import/export

//* enhanced object  literal

//! destructuring
let user = {
  _id: 1,
  name: "Ram",
  email: "ram@gmail.com",
  password: "1234567",
};
let user1 = {
  _id: 1,
  name: "Ram",
  email: "ram@gmail.com",
  password: "1234567",
};

// let name = user.name;
// let email = user.email;

// const { name, email } = user;
// console.log(full_name, email);

const { name: user1_name, email: user1_email } = user1;

let marks = [53, 50, 76, 89, 65];
// let [a, b, c] = marks;

//! rest operator ...
const { name, _id, email, password, ...rest } = user;
// console.log(rest);

let [a, b, c, ...others] = marks;
// console.log(others);

//! rest parameter ...

// const add = (a = 0, b = 0) => {
//   return a + b;
// };
const add = (...numbers) => {
  console.log(numbers);
  // return a + b;
  return numbers.reduce((acc, num) => acc + num);
};

// console.log(add(12, 4));
// console.log(add(12, 4, 45));
// console.log(add(4)); //

//! spread operator ...

// let x = {
//   a: 10,
//   b: 20,
// };

// let y = {
//   c: 123,
//   ...x,
//   // a: x.a,
//   // b: x.b,
// };

let x = {
  a: 10,
  b: 20,
};
let y = {
  a: 20,
  d: 40,
};
let z = { ...y, ...x };
// console.log(x, y);
console.log(z); //{ a: 10, d: 40, b: 20 }
