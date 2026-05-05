function mission(name, time, fail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        reject(name + " Gagal");
      } else {
        resolve(name + " Berhasil");
      }
    }, time);
  });
}

// 1. Promise.all (Semua Harus Berhasil)
Promise.all([
  mission("Mage", 1000),
  mission("Fighter", 800),
  mission("Marksman", 1200),
])
  .then((res) => {
    console.log("Semua misi selesai :", res);
  })
  .catch((err) => {
    console.log("Misi gagal :", err);
  });

// 2. Promise.race (Siapa Cepat Dia Menang)
Promise.race([
  mission("Mage", 1000),
  mission("Fighter", 800),
  mission("Marksman", 1200),
]).then((winner) => {
  console.log("Pemenang :", winner);
});

// 3. Promise.allSettled (Tunggu Semua, Tidak Peduli Gagal)
Promise.allSettled([
  mission("Mage", 1000),
  mission("Fighter", 800, true),
  mission("Marksman", 1200),
]).then((res) => {
  console.log("---Hasil semua player : ---");
  console.log(res);
});
