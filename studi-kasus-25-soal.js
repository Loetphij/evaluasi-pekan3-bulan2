// Bagian B: Studi Kasus / Soal Cerita (25 soal)

// Level Gampang (10 soal)

// 1. Kamu punya array objek barang: `{ nama: "Buku", harga: 10000 }`. Ubah array tersebut menjadi JSON string dan tampilkan di console.  
//    **Clue:** gunakan `JSON.stringify()` pada array objek.
    console.log("- 1 -")
    const barang = { nama: "Buku", harga: 10000 }
    const barangStr = JSON.stringify(barang)
    console.log(barangStr)

// 2. Buat fungsi `hitungLuas` yang menerima panjang dan lebar, lalu panggil dengan callback untuk menampilkan hasilnya di console.  
//    **Clue:** callback dipanggil dengan hasil perkalian panjang × lebar.  
    console.log("- 2 -")
    function hitungLuas(panjang, lebar, callback){
        return callback(panjang, lebar)
    }
    console.log(hitungLuas(15, 10, (x, y) => x * y));

// 3. Buat fungsi yang memanggil API `https://jsonplaceholder.typicode.com/users` menggunakan Promise, lalu tampilkan data di console.  
//    **Clue:** gunakan `fetch().then(res => res.json())`.  
    console.log("- 3 -")
    function panggilAPI(){
        return fetch(`https://jsonplaceholder.typicode.com/users`)
            .then(res => res.json())
            .then(data => {
                console.log(data)
            })
            .catch(error => {
                console.error(`Error : ${error}`)
            })
        }
    panggilAPI()
// 4. Ubah data JSON string `{"nama":"Andi","umur":20}` menjadi objek JavaScript, lalu akses propertinya.  
//    **Clue:** pakai `JSON.parse()` lalu ambil `obj.nama`.  
    console.log("- 4 -")
    const jsonStr =  `{"nama":"Andi","umur":20}`
    const jsonParsed = JSON.parse(jsonStr)
    console.log(jsonParsed)

// 5. Tulis fungsi `sayHello` yang dijalankan setelah 2 detik menggunakan `setTimeout`, tapi pakai callback.  
//    **Clue:** callback dipanggil di dalam `setTimeout`.  
    console.log("- 5 -")
    function sayHello(callback) {
        setTimeout(() => {callback("Hello, world!");}, 2000);
    }
    sayHello((message) => {
        console.log(message);
    });


// 6. Buat fungsi yang mengambil `id="judul"` pada HTML, lalu ubah teksnya menjadi `"Belajar DOM Selection"`.  
//    **Clue:** gunakan `getElementById()` atau `querySelector()`.  
    // console.log("- 6 -")
    // const judul = document.getElementById("judul").innerText = "Belajar DOM Selection"
    
// 7. Buat fungsi dengan Promise yang resolve setelah 3 detik dengan pesan `"Data Berhasil Diambil"`. Tampilkan hasilnya.  
//    **Clue:** bungkus `setTimeout` di dalam `new Promise`.  
    console.log("- 7 -")
    function getData() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(console.log("Data ditemukan"))
            }, 3000)
        })
    }
    getData()

// 8. Buat program dengan Promise chaining: step 1 → `"Login User"`, step 2 → `"Ambil Data"`, step 3 → `"Tampilkan Dashboard"`.  
//    **Clue:** return string baru di setiap `.then()`.  
    console.log("- 8 -")
    function loginUser() {
        return new Promise((resolve, reject) => {
            resolve("Step 1: Login User")
        })
    }
    loginUser()
        .then((result) => {
            console.log(result)
            return "Step 2: Ambil Data"
        })
    .then((result) => {
        console.log(result)
        return "Step 3: Tampilkan Dashboard"
    })
    .then((result) => {
    console.log(result)
    })
    
// 9. Pilih semua paragraf `<p>` dengan `querySelectorAll`, lalu ubah warnanya jadi biru.  
//    **Clue:** lakukan looping `forEach` pada hasil query.  
    // const paragraf = document.querySelectorAll("p")
    // paragraf.forEach(p => {p.style.color = "blue"})

// 10. Buat fungsi `bagi(a,b)` dengan `try...catch` agar ketika `b=0`, muncul error `"Tidak bisa membagi dengan nol"`.
console.log("- 10 -")
try {
    function bagi(a, b){
        if(b === 0) {
        throw new Error("Tidak bisa dibagi nol")
        }
        return a / b
    }
} catch {
    console.log("Error", error.message)
}

console.log(bagi(70, 2))
console.log(bagi(70, 5))

// ---

// Level Medium (8 soal)

// 11. Kamu diminta membuat modul `math.js` berisi fungsi `tambah` dan `kurang`. Import modul tersebut di `main.js` dan gunakan.  
//    **Clue:** gunakan `export function tambah(){}` lalu `import {tambah}`.  
    // ada di no.11/

// 12. Buat fungsi `ambilUser(id)` yang menerima ID lalu fetch ke `https://jsonplaceholder.typicode.com/users/{id}` menggunakan async/await.  
//    **Clue:** `const res = await fetch(url); const data = await res.json()`.  
    console.log("- 12 -")
    async function ambilUser(id) {
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
            const data = await res.json();
            console.log(data);
        } catch (error) {
            console.error("Error:", error);
        }
    }
    ambilUser(1);

// 13. Kamu punya array angka `[1,2,3,4,5]`. Ubah semua angkanya jadi kuadrat menggunakan callback anonim di `.map()`.  
//    **Clue:** `(num) => num * num`.
    const arrAngka = [ 1, 2, 3, 4, 5 ]
    const arrKuadrat = arrAngka.map((num) => num * num)
    console.log(arrKuadrat)
// 14. Buat program async/await untuk fetch `https://jsonplaceholder.typicode.com/posts`. Jika gagal, tangkap error dengan try...catch.  
//    **Clue:** bungkus `await fetch` di dalam `try {}`.  
    async function getPosts(params) {
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
            const data = await res.json();
            console.log(data);
        } catch (error) {
            console.error("Error:", error);
        }
    }
// 15. Tulis script yang membaca JSON string dari server, lalu mengubah properti `status` menjadi `"active"`.  
//    **Clue:** parse → ubah properti → stringify lagi.  
    console.log("- 15 -")
    let jsonString = `{"status": "inactive"}`

    let obj = JSON.parse(jsonString)
    obj.status = "active"

    let newJsonStr = JSON.stringify(obj)

    console.log("Hasil object:", obj)
    console.log("Hasil JSON string:", newJsonStr)

// 16. Buat fungsi `getProduk()` yang return Promise. Jika stok ada, resolve `"Produk Tersedia"`, jika tidak, reject `"Produk Habis"`.  
//    **Clue:** pakai `if (stok > 0) resolve(...); else reject(...)`.  
    let stok = 1
    function getProduk() {
        return new Promise((resolve, reject) => {
            if(stok > 0) {
                resolve("Stok tersedia")
            } else {
                reject("Stok habis")
            }
        })
    }
    getProduk()
    .then((hasil) => {
        console.log(hasil)
    }).catch((error) => {
        console.log(error)
    })

// 17. Pilih elemen `<img id="banner">` lalu ubah `src`-nya jadi `"banner.jpg"`, kemudian ubah lebarnya jadi `300px`.  
//    **Clue:** akses pakai `document.getElementById("banner")`.  
    
// 18. Buat Promise chaining untuk simulasi: `"Connect Database"` → `"Ambil Data Produk"` → `"Tampilkan Data"` dengan jeda 1 detik tiap step.  
//    **Clue:** gunakan `setTimeout` di dalam Promise.  
    console.log("- 18 -")
    function delayAction(message) {
        return new Promise((resolve) => {
            setTimeout(() => {
            console.log(message)
            resolve()
            }, 1000)
        })
    }

    delayAction("Connect Database")
    .then(() => delayAction("Ambil data produk"))
    .then(() => delayAction("Tampilkan data"))
    .catch((err) => console.error("Error:", err))

// ---

// Level Sulit (5 soal)

// 19. Kamu punya modul `konversi.js` yang berisi fungsi `toJSON(obj)` dan `toObject(json)`. Gunakan di `app.js`.  
//    **Clue:** `export` keduanya lalu `import {toJSON, toObject}`.  
    // di no.19/

// 20. Buat callback hell sederhana: login → ambil data → tampilkan data → simpan log. Lalu refactor menjadi Promise chaining.  
//    **Clue:** mulai dari `setTimeout` bersarang, lalu pecah ke Promise.  

// 21. Buat async function yang mengambil data `https://jsonplaceholder.typicode.com/comments`, lalu filter komentar yang email-nya mengandung `"@gmail.com"`.  
//    **Clue:** gunakan `data.filter(c => c.email.includes("@gmail.com"))`.  

// 22. Tulis fungsi `prosesData(data)` yang berjalan async. Jika data kosong, lempar error `"Data tidak boleh kosong"`. Tangani error dengan try...catch.  

// 23. Pilih semua elemen dengan `class="card"` lalu ubah teks, warna background, dan tambahkan border berbeda-beda untuk tiap card.  
//    **Clue:** gunakan `querySelectorAll(".card").forEach(...)`.  

// ---

// 🔹 Level Extra Sulit (2 soal – Fetch API)

// 24. Buat program async/await yang fetch dari `https://equran.id/api/v2/surat`, lalu tampilkan semua nama surat di halaman HTML dalam bentuk list `<ul><li>...</li></ul>`.  
//    **Clue:** looping hasil `data.data` lalu buat elemen `<li>` pakai `innerHTML`.  

// 25. Buat script async yang fetch dari `https://jsonplaceholder.typicode.com/todos`. Hitung berapa banyak todo yang `completed: true`, lalu tampilkan hasilnya.  
//    **Clue:** gunakan `filter(todo => todo.completed).length`.