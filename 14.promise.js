//! promise
// object

//? states
//! 1. pending
//! 2. resolved/ fulfilled
//! 3. rejected

//* create a promise
// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     // logic -> result ->
//     resolve("promise fulfilled");
//     // reject({ message: "promise rejected" });
//   }, 3000);
// });

console.log("start");
//! promise handling
// promise
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("finally");
//   });

// console.log("end");

const getUser = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "user fetch failed" });
      } else {
        resolve({
          message: "user fetched",
          data: { _id: 1, full_name: "John Doe", email: "john@gmail.com" },
        });
      }
    }, 4000);
  });
};

const getPosts = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "posts fetch failed" });
      } else {
        resolve({
          message: "posts fetched",
          data: [
            { _id: 1, userId: userId, title: "post 1" },
            { _id: 2, userId, title: "post 1" },
          ],
        });
      }
    }, 2000);
  });
};

// const userPromise = getUser();
// getUser()
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//! promise chaining
// getUser()
//   .then((data) => {
//     console.log(data);
//     return getPosts(data.data._id);
//   })
//   .then((posts) => {
//     console.log(posts);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//todo: async function
// async function getData() {
//   return "data fetched";
// }

// console.log(getData());
// getData().then((data) => {
//   console.log(data); //
// });

// await
// async function getData() {
// console.log("data fetch start");
//   const data = await getUser();
// console.log("data fetch end", data);
// }

//! async/await
//! try/catch
// async function getData() {
//   try {
//     const data = await getUser();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log("finally");
//   }
// }

// //* promise chain with async/await
// async function getData() {
//   try {
//     const user = await getUser(); // 4s
//     console.log(user);
//     const posts = await getPosts(user.data._id); // 3s
//     console.log(posts);
//   } catch (error) {
//     console.log("catch");
//     console.log(error);
//   }
// }

// console.log("start");
// getData();
// console.log("end");

//! fetch api
// send network request
// https://jsonplaceholder.typicode.com
// /users , /posts ,/todos

//! promise chain
// fetch("https://jsonplaceholder.typicode.com/users/1", {
//   method: "GET",
//   })
//   .then((response) => {
//     // console.log(response);
//     return response.json();
//   })
//   .then((users) => {
//     console.log(users);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//! using async await
const fetchTodo = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/20",
      {
        method: "GET",
      },
    );

    const todo = await response.json();
    console.log(todo);
  } catch (error) {
    console.log(error);
  }
};

// fetchTodo();

//! promise combinators run independent promises concurrently

// const getUser = () => Promise.resolve({ id: 1, name: "Alex" });
// const getPosts = () => Promise.resolve([{ id: 1, title: "Hello" }]);

// Resolves when every promise fulfills; rejects as soon as one rejects.
// const loadUserAndPosts = async () => {
//   try {
//     const [user, posts] = await Promise.all([getUser(), getPosts()]);
//     console.log({ user, posts });
//   } catch (error) {
//     console.log("A request failed:", error);
//   }
// };

// Waits for every promise and reports each result without short-circuiting.
// const inspectRequests = async () => {
//   const results = await Promise.allSettled([getUser(), getPosts()]);
//   results.forEach((result) => {
//     if (result.status === "fulfilled") {
//       console.log("Success:", result.value);
//     } else {
//       console.log("Failure:", result.reason);
//     }
//   });
// };

// Settles with the first promise to settle, whether fulfilled or rejected.
// const firstResult = Promise.race([getUser(), getPosts()]);

// // Fulfills with the first successful result; rejects if every promise rejects.
// const firstSuccessfulResult = Promise.any([getUser(), getPosts()]).catch(
//   (error) => {
//     // AggregateError contains the rejection reasons in error.errors.
//     console.log("All requests failed:", error.errors);
//   },
// );

// all ->
// allSettled ->
// race ->
// any ->

//! all
const all = async () => {
  console.log("promise.all");
  try {
    const promises = [getUser(), getPosts(101)];
    const res = await Promise.all(promises);
    console.log(res);
  } catch (error) {
    console.log("error");
    console.log(error);
  }
};

//* allSettled;
const allSettled = async () => {
  console.log("promise.all");
  try {
    // const promises = [getUser(), getPosts(101)];
    const res = await Promise.allSettled([getUser(), getPosts(101)]);
    console.log(res);
  } catch (error) {
    console.log("error");
    console.log(error);
  }
};

//* race;
const race = async () => {
  try {
    const promises = [getUser(), getPosts(101)];
    const res = await Promise.race(promises);
    console.log(res);
  } catch (error) {
    console.log("error");
    console.log(error);
  }
};

//* any;
const any = async () => {
  try {
    const promises = [getUser(), getPosts(101)];
    const res = await Promise.any(promises);
    console.log(res);
  } catch (error) {
    console.log("error");
    console.log(error);
  }
};
// any();
