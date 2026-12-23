//! event loop

//* 1. callstack ->
//* 2. web apis: timers: setTimeout , setInterval , promises: , fetch , dom events , geolocation
//* 3. task queue
//*    macro task queue: 1
//*    micro task queue: 0
//* 4. event loop

const timer_id = setTimeout(() => {
  console.log("processing"); // after 2sec
}, 2000);

//

// function a() {
//   function b() {
//     function c() {}
//     c();
//   }

//   b();

// }
// a(); //
