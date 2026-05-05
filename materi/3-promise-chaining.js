Promise.resolve(10)
  .then((num) => {
    console.log("Step 1 :", num);
    return num + 5;
  })
  .then((num) => {
    console.log("Step 2:", num);
    return num * 2;
  })
  .then((num) => {
    console.log("Step 3:", num);
  });

function fetchUserById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: id, name: "User" + id });
    }, 1000);
  });
}

fetchUserById(1)
  .then((user) => {
    console.log(user.name);
    return fetchUserById(2);
  })
  .then((user) => {
    console.log(user.name);
  });
