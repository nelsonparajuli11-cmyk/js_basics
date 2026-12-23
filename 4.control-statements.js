//* control flow

//! conditional

// console.log("start");
// //* if
// const age = 17;

// if (age >= 18) {
//   console.log("can vote");
// }

// console.log("end");

//* if-else

//* else-if
// let score = 90;
//
// if (score >= 90) {
//   console.log("A+");
// } else if (score >= 80) {
//   console.log("A");
// } else if (score >= 70) {
//   console.log("B");
// } else {
//   console.log("fail");
// }

// let score = 90;

// if (score >= 40) {
//   console.log("pass");
// } else if (score >= 90) {
//   console.log("A+");
// }

//* switch
// role =

// let day = 3;

// switch (day) {
//   case 1: {
//     console.log("Sunday");
//     break;
//   }
//   case 2: {
//     console.log("Monday");
//     break;
//   }
//   case 3: {
//     console.log("Tuesday");
//     break;
//   }
//   case 4: {
//     console.log("Wednesday");
//     break;
//   }
//   default: {
//     console.log("Enter day between 1-7");
//   }
// }

// 1-7
// 1,7 -> weekend
// 2,5 -> work day

let day = 1;

switch (day) {
  case 1:
  case 7: {
    console.log("Weekend");
    break;
  }
  case 2:
  case 3:
  case 4:
  case 5:
  case 6: {
    console.log("Work day");
    break;
  }

  default: {
    console.log("Enter day between 1-7");
  }
}

//! looping
//* do-while
// console.log("start");

// console.log("----do while----");
let i = 1;
// do {
//   console.log(i);
//   i++; //! update
// } while (i <= 10);

// console.log("end");
//* while

// let i = 34

// console.log("----while---");
// let j = 1;
// while (j <= 10) {
//   console.log(j);
//   j++;
// }

//* for
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// let balance = 0;

//! jump keywords
//* break  //
// for (let i = 1; i <= 10; i++) {
//   if (i === 5) {
//     break;
//   }
//   console.log(i);
// }

//* continue
// for (let i = 1; i <= 10; i++) {
//   if (i === 5) {
//     continue;
//   }
//   console.log(i);
// }

//* even numbers
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 !== 0) {
//     continue;
//   }
//   console.log(i);
// }

//* odd numbers
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   console.log(i);
// }

//! print prime numbers   1-100

//todo:

//? for in
let user = {
  _id: 1,
  name: "Ram",
  email: "ram@gmail.com",
};
for (let key in user) {
  console.log(key, user[key]); //
}

//? for of
// let numbers = [12, 34, 56, 54];

// for (let value of numbers) {
//   console.log(value);
// }

// for (let value of "hello world") {
//   console.log(value);
// }
