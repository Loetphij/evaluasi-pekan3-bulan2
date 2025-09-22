1. Apa perbedaan mendasar antara *callback function* dan *Promise* dalam menangani proses asynchronous?  
   **Clue:** pikirkan soal "pyramid of doom" vs chaining `.then()`
    JAWAB: Cara kerja callback adalah dengan membuat function didalam funtion yg lain sehingga terlihat bertingkat-tingkat. Sedangkan chaining menyambungkan beberapa code (biasanya function) dengan .then() 

2. Mengapa `async/await` sering dianggap lebih mudah dibaca dibandingkan Promise chaining? Berikan contoh singkat.  
   **Clue:** bayangkan kode sinkron biasa, tapi ada `await`.  
    JAWAB:  Karena `async/await` seperti code sinkron biasa tapi ada `await` untuk menunggu jalannya code yang sebelumnya. Sedangkan kalau menggunakan promise chaining terkesan seperti bertingkat2. Contoh async/await :
            async function run() {
                try {
                    const result = await getData();
                    const final = await processData(result);
                    console.log(final);
                } catch (error) {
                    console.error(error);
                }
            }

3. Jelaskan apa fungsi `try...catch` dalam JavaScript, dan berikan contoh kasus nyata yang membutuhkan error handling.  
   **Clue:** gimana kalau koneksi API gagal atau data kosong.  
    JAWAB: `try...catch` digunakan untuk menjalankan code dan menangkap error apabila ditemukan, misalnya:
    async function fetchInvalidJSON() {
        try {
            const response = await fetch("https://picsum.photos/200");
            const data = await response.json();
            console.log("Data:", data);
        } catch (error) {
            console.error("Error parsing JSON:", error.message);
        }
    } 
    Hasilnya yg keluar adalah "Error parsing JSON: .... " karena data yg diminta bukan json alias invalid

4. Sebutkan perbedaan antara `JSON.stringify()` dan `JSON.parse()`, lalu berikan contoh penggunaan keduanya pada data objek JavaScript.  
   **Clue:** satunya ubah ke string, satunya balik lagi ke objek.  
    JAWAB: `JSON.stringify()` untuk mengubah objek menjadi string (file json).
            contoh: 

            const jsObj = '{nama:"Ali", umur:20}';
            const obj = JSON.stringify(jsObj);
            console.log(obj); // maka yg keluar {"nama": "Ali", "umur": 20}
            ----------------------------------------------------------------------------------
            Sebaliknya `JSON.parse()` mengubah file string/json menjadi objek JS biasa
            contoh: 
            
            const jsonStr = '{"nama":"Ali", "umur":20}';
            const obj = JSON.parse(jsonStr);
            console.log(obj); // maka yg keluar {nama: "Ali", umur: 20}
            ----------------------------------------------------------------------------------
5. Mengapa modularisasi (`import/export`) sangat penting dalam proyek besar? Apa resiko kalau semua code ditulis dalam satu file?  
   **Clue:** bayangkan proyek 5000 baris kode jadi 1 file.  
    JAWAB: Supaya dapat memudahkan untuk membagi atau mengkategorikan file sesuai fungsinya, apalagi kalau bekerja secara tim dapat dibagi dengan baik sehingga dapat mengerjakan bagian masing2. Resiko apabila semua script ditulis dalam satu file akan menyulitkan programmer untuk mencari fungsi atau kode tertentu, dan juga apabila salah satu kode salah/error bisa menyebabkan kode2 yg lain tidak dapat dijalankan