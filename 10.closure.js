//* closure

const parent = () => {
  const x = "parent var";

  const child = () => {
    console.log(x);
  };
  //   child();
  return child;
};

// const inner = parent();
// inner(); //
// inner(); //
// inner(); //

// const Counter = () => {
//   let count = 0;

//   return () => {
//     return ++count;
//   };
// };

//* closure
// const counter = Counter(); // memory: {count:5}
// const counter1 = Counter(); // {count:3}
// console.log(counter()); // 1
// console.log(counter1()); // 1
// console.log(counter()); // 2
// console.log(counter1()); // 2
// console.log(counter()); // 3
// console.log(counter()); // 4
// console.log(counter()); // 5
// console.log(counter1()); // 3

// const Counter = () => {
//   let count = 0;

//   const increment = () => {
//     count++;
//     console.log(count);
//   };
//   const decrement = () => {
//     count--;
//     console.log(count);
//   };

//   const getCount = () => {
//     return count;
//   };
//   return {
//     increment,
//     decrement,
//     getCount,
//   };
// };

//* closure
// const counter = Counter();
// counter.increment();
// counter.increment();
// counter.increment();
// console.log(counter.getCount());
// counter.decrement();
// console.log(counter.getCount());

//! function factory
const add = (factor) => {
  return (num) => {
    return factor + num;
  };
};

// note: const add1 = (factor) => (num) => factor + num;

const add10 = add(10);
const add100 = add(100);
console.log(add10(10));
console.log(add10(5));
console.log(add100(5));

const Counter = () => {
  let balance = 0;

  return {
    increment(amount) {
      balance += amount;
    },
    decrement() {
      count--;
      console.log(count);
    },
    getCount() {
      return count;
    },
  };
};
