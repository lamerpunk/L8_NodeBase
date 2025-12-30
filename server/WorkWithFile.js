
const fs = require("fs");
const path = require("path");

function readFile(filePath) {
  return fs.readFileSync(filePath, "utf-8");
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, content, "utf-8");
}

function deleteFile(filePath) {
  fs.unlinkSync(filePath);
}

function createDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function deleteDir(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmdirSync(dirPath, { recursive: true });
  }
}

function readDir(dirPath) {
  return fs.readdirSync(dirPath);
}

function createDirsGroup(basePath, dirs) {
  dirs.forEach(dir => {
    const fullPath = path.join(basePath, dir);
    createDir(fullPath);
  });
}
function createFilesGroup(basePath, files) {
  files.forEach(file => {
    const fullPath = path.join(basePath, file);
    writeFile(fullPath, "");
  });
}
module.exports = {
  readFile,
  writeFile,
  deleteFile,
  createDir,
  deleteDir,
  readDir,
  createDirsGroup,
  createFilesGroup
};
