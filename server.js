// 1. Memanggil framework Express
const express = require('express');
const app = express();

// 2. Menentukan Port (jalur) server
const PORT = 3000;

// 3. Memberitahu Express untuk menyajikan file statis dari folder 'public'
app.use(express.static('public'));

// 4. Menyalakan Server
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Server ACCÈS-32 Berjalan Sempurna!`);
    console.log(`🌐 Buka di browser: http://localhost:${PORT}`);
    console.log(`=========================================`);
});