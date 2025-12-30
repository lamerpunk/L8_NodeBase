 const fs = require("fs");
const path = require("path");

async function writeJson(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

async function readJson(filePath) {
  const content = await fs.readFile(filePath, "utf-8");
  return JSON.parse(content);
}

async function updateJson(filePath, newData) {
  await fs.writeFile(filePath, JSON.stringify(newData, null, 2), "utf-8");
}

async function clearFile(filePath) {
  await fs.writeFile(filePath, "", "utf-8");
}

async function cleanFile(filePath) {
  let content = await fs.readFile(filePath, "utf-8");
  content = content.replace(/[0-9]/g, "").toLowerCase();
  await fs.writeFile(filePath, content, "utf-8");
}

async function copyFile(src, dest) {
  await fs.copyFile(src, dest);
}

async function createFolder(folderPath) {
  await fs.mkdir(folderPath, { recursive: true });
}

async function deleteFolder(folderPath) {
  await fs.rm(folderPath, { recursive: true, force: true });
}

async function listProjectFiles(baseDir) {
  const exclude = ["node_modules", ".git"];
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    let files = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        files = files.concat(await walk(fullPath));
      } else {
        files.push(fullPath);
      }
    }
    return files;
  }
  return await walk(baseDir);
}

async function clearProject(baseDir) {
  const exclude = ["node_modules", ".git"];
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        await fs.rm(fullPath, { recursive: true, force: true });
      } else {
        await fs.unlink(fullPath);
      }
    }
  }
  await walk(baseDir);
}
function writeJsonSync(filePath, data) {
  fsSync.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

function readJsonSync(filePath) {
  const content = fsSync.readFileSync(filePath, "utf-8");
  return JSON.parse(content);
}

function updateJsonSync(filePath, newData) {
  fsSync.writeFileSync(filePath, JSON.stringify(newData, null, 2), "utf-8");
}

function clearFileSync(filePath) {
  fsSync.writeFileSync(filePath, "", "utf-8");
}

function cleanFileSync(filePath) {
  let content = fsSync.readFileSync(filePath, "utf-8");
  content = content.replace(/[0-9]/g, "").toLowerCase();
  fsSync.writeFileSync(filePath, content, "utf-8");
}

function copyFileSync(src, dest) {
  fsSync.copyFileSync(src, dest);
}

function createFolderSync(folderPath) {
  fsSync.mkdirSync(folderPath, { recursive: true });
}

function deleteFolderSync(folderPath) {
  fsSync.rmSync(folderPath, { recursive: true, force: true });
}

function listProjectFilesSync(baseDir) {
  const exclude = ["node_modules", ".git"];
  function walk(dir) {
    const entries = fsSync.readdirSync(dir, { withFileTypes: true });
    let files = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        files = files.concat(walk(fullPath));
      } else {
        files.push(fullPath);
      }
    }
    return files;
  }
  return walk(baseDir);
}

function clearProjectSync(baseDir) {
  const exclude = ["node_modules", ".git"];
  function walk(dir) {
    const entries = fsSync.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        fsSync.rmSync(fullPath, { recursive: true, force: true });
      } else {
        fsSync.unlinkSync(fullPath);
      }
    }
  }
  walk(baseDir);
}
