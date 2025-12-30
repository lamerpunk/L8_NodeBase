require('dotenv').config();
const fs=require('fs');
const path=require('path');
const os=require('os');
console.log(process.env.NAME);      
console.log(process.env.SURNAME);    
console.log(process.env.GRUP_NUMBER);
const dirPath1=path.join(__dirname,'Derictjry');
const filePath1=path.join(dirPath1,'index2.js');
fs.writeFileSync(filePath1,' ',{recursive:true});
fs.access(filePath1, fs.constants.F_OK, (err) => {
  if (err) {
    console.log('Файл не найден');
  } else {
    console.log('Файл существует');
  }
});
