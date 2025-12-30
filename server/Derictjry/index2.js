const bcrypt = require("bcrypt");
require("dotenv").config();
console.log("Текущий режим работы приложения:", process.env.MODE);

async function hashPasswords() {
  const passwords = Array.from({ length: 13 }, (_, i) => `password${i + 1}`);
  const saltRounds = 10;

  const promises = passwords.map(async (pwd, i) => {
    const start = Date.now();
    const hash = await bcrypt.hash(pwd, saltRounds);
    const end = Date.now();
    console.log(`Пароль ${i + 1} зашифрован за ${end - start} мс`);
    return hash;
  });

  const results = await Promise.all(promises);}
  hashPasswords(); 
  console.log("Текущий режим работы приложения:", process.env.MODE);