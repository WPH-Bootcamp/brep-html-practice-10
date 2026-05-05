// console.log("start");
// setTimeout(() => {
//   console.log("async");
// }, 3000);
// console.log("end");

// 1. Create Function
function sayHello(name, callback) {
  console.log("Hello,", name);
  callback("hehe");
}

// 1. Create Function
function done(test) {
  console.log("doneeee", test);
}

// 2. Call (Invoke) Function
sayHello("Budi", done);

/**
 * Parameter : nilai yang ada pada saat pembuatan fungsi
 * Argument : nilai yang ada saat pemanggilan (invoke) fungsi
 */

setTimeout(() => {
  console.log("Jalanin selama 3 detik");
}, 3000);

setTimeout(() => {
  console.log("Langkah 1");
  setTimeout(() => {
    console.log("Langkah 2");
    setTimeout(() => {
      console.log("Langkah 3");
    }, 1000);
  }, 1000);
}, 1000);
