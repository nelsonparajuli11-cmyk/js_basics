//* hoisting
//? is a behavior of js where variable & function declarations are processed before  code execution
//?  variable & function declarations are moved to top of their respective scope

// js execution phases: memory creation phase & execution phase
// {a:10 ,greet:(){} }
// var a;
console.log(a); //
var a = 10;
// a = 10;
console.log(a); // 10

// greet();

// function greet() {
//   console.log("Hello world");
// }

// greet();

// let , const
// console.log(b);
let b = 23;

// console.log(c);
const c = 23;

//? TDZ -> temporal dead zone

//* function expression
// hoist();
// console.log(hoist);

var hoist = () => {
  console.log("hoist");
  return 10;
};

// console.log(hoist);

// console.log(hoist());

function greet() {
  console.log(x); //

  var x = 30;
  console.log(x);
}

greet();
