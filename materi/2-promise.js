let isBikeSave = true;
const janji = new Promise(function (resolve, reject) {
  setTimeout(() => {
    if (isBikeSave) {
      resolve("Order telah tiba");
    } else {
      reject("Order dibatalkan");
    }
  }, 3000);
});

console.log(janji);

janji
  .then((data) => console.log(data))
  .catch((error) => console.error(error))
  .finally(() => {
    console.log("Pesanan selesai, silahkan cek pesanan lain");
  });
