//* object
// user -> name , email , id , password
// let name = "Ram ";
// let email = "ram@gmail.com";
// let _id = 1;

//! object constructor
const obj = new Object();
// console.log(obj); // {}

//! object literal
const obj1 = {}; // {}

// console.log(obj, obj1);

// 100
let user = {
  _id: 1,
  name: "Ram",
  email: "ram@gmail.com",
  //   keyToRead: 1234567,
};

//* accessing properties/ read
//! dot notation -> .
// console.log(user.name);
// const name = user.name;
// console.log(name);

//! bracket notation -> []
console.log(user["email"]); // user.email
const email = user["email"];
console.log(email);

//
// console.log(user["full name"]);
//* dynamic key / variable

let keyToRead = "email";

keyToRead = "_id";

// console.log(user.keyToRead); //
// console.log(user[keyToRead]); // user['email']

//* adding new property
// user.password = "1234567";
// user["address"] = "ktm";

// console.log(user);

//* modify properties

// user.name = "John Doe";

//* delete
// delete user.address;

// console.log(user);

let product = {
  name: "Laptop",
  price: 120000,
  discount: 10,
  specs: {
    ram: "16 GB",
    storage: "256 SSD",
    processor: "Intel i7",
  },
};

// .ram , [] -> storage
// console.log(product.specs.ram);

// console.log(product["specs"]["processor"]);

// product.price = 1300000;

// console.log(product);

//! optional chain  (?.)
console.log(product.specs.ram);

product = {
  name: "",
  price: "",
  discount: 2,
};
//     console.log(product.specs.ram);

// if (product) {
//   if (product.specs) {
//     console.log(product.specs.ram);
//   }
// }
console.log(product?.specs?.ram ?? "-");

// todo: destructuring
//todo: spread operator , rest operator
