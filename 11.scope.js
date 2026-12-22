//* scope

//! global scope
// let x = "let";
// const y = "const";
// var z = "var";
// var x = 12;
//! block scope  -> {}
if (true) {
  //   let x = "let";
  //   const y = "const";
  //   var z = "var";
  //   var x = 30;
  console.log("---block-----");

  //   console.log(x, y, z);
}

// x += 10;
// console.log(x); //

// console.log(z); //

//! function scope ->
// function scope() {
//   let x = "let";
//   const y = "const";
//   var z = "var";
//   console.log("---function-----");
// }

// scope();

// console.log(z);

//! lexical scope
// function parent() {
//   let x = 10;
//   console.log(x);
//   //   console.log(y);
//   function child() {
//     let y = 40;
//     x = 100;
//     console.log(x); //
//   }
//   child();
// }

// parent();

//* scope chaining
let x = 10;

function parent() {
  let x = 100;
  //   console.log(x);
  //   console.log(y);
  function child() {
    let x = 40;
    console.log(x); //
  }
  child();
}

parent();

//* module scope
