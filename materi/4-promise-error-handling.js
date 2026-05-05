// 1.
new Promise((_, reject) => {
  reject(new Error("gagal"));
}).catch((error) => {
  console.error("Error :", error.message);
});

// 2.
Promise.resolve()
  .then(() => {
    throw new Error("Boom");
  })
  .catch((error) => {
    console.error("Error :", error.message);
  });

// 3.
Promise.reject(new Error("Error 1")).catch((error) => {
  console.log("Caught:", error.message);
});

// 4.
Promise.resolve()
  .then(() => {
    throw new Error("Step 1 Error");
  })
  .then(() => {
    console.log("Step 2");
  })
  .catch((err) => {
    console.error("Caught :", err.message);
  });

// 5.
Promise.reject(new Error("Error Awal"))
  .catch((err) => {
    console.log("Handle dulu :", err.message);
    throw new Error("Error Selanjutnya");
  })
  .catch((err2) => {
    console.error("Final Error :", err2.message);
  });
