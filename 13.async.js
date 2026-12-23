//* synchronous programming

//* async

//* setTimeout
// setTimeout(callback,time_out_in_ms)
// console.log("start");

const timer_id = setTimeout(
  (message, user) => {
    console.log("processing", message, user); // after 2sec
  },
  2000,
  "Hello world",
  "Alice",
);

clearTimeout(timer_id);
// console.log(timer_id);

//* setInterval
// setInterval(callback,interval,...args)

// console.log("start");

// let i = 0;

// const interval_id = setInterval(() => {
//   console.log(i);
//   if (i === 10) {
//     clearInterval(interval_id);
//   }
//   i++;
// }, 1000);

// console.log("end");

//* countdownTimer(time_in_sec) => HH:MM:SS

// 10 => HH:MM:SS  -> 00:00:10
// 9 => HH:MM:SS  -> 00:00:09

const countdown = (time_in_sec) => {
  //
};

countdown(10); //
