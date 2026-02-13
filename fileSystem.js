const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const SERVICE_DIRS = new Set(['node_modules', '.git', '.vscode', '.cursor']);
const SERVICE_FILES = new Set(['package-lock.json']);

function isServiceEntry(entryName) {
  return SERVICE_DIRS.has(entryName) || SERVICE_FILES.has(entryName);
}

function writeFileSync(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf8');
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function overwriteFileSync(filePath, newContent) {
  fs.writeFileSync(filePath, newContent, 'utf8');
}

function clearFileSync(filePath) {
  fs.writeFileSync(filePath, '', 'utf8');
}

function cleanNoiseInFileSync(filePath) {
  const data = readFileSync(filePath);
  const cleaned = data.replace(/[0-9]/g, '').toLowerCase();
  overwriteFileSync(filePath, cleaned);
}

function copyFileSync(sourcePath, targetPath) {
  fs.copyFileSync(sourcePath, targetPath);
}

function createDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function removeDirSync(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
}

function listProjectFilesSync(rootDir) {
  const result = [];

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (isServiceEntry(entry.name)) continue;
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else {
        result.push(fullPath);
      }
    }
  }

  walk(rootDir);
  return result;
}

function clearProjectSync(rootDir) {
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isServiceEntry(entry.name)) continue;
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fs.rmSync(fullPath, { force: true });
    }
  }
}

async function writeFileAsync(filePath, content) {
  await fsp.writeFile(filePath, content, 'utf8');
}

async function readFileAsync(filePath) {
  return fsp.readFile(filePath, 'utf8');
}

async function overwriteFileAsync(filePath, newContent) {
  await fsp.writeFile(filePath, newContent, 'utf8');
}

async function clearFileAsync(filePath) {
  await fsp.writeFile(filePath, '', 'utf8');
}

async function cleanNoiseInFileAsync(filePath) {
  const data = await readFileAsync(filePath);
  const cleaned = data.replace(/[0-9]/g, '').toLowerCase();
  await overwriteFileAsync(filePath, cleaned);
}

async function copyFileAsync(sourcePath, targetPath) {
  await fsp.copyFile(sourcePath, targetPath);
}

async function createDirAsync(dirPath) {
  await fsp.mkdir(dirPath, { recursive: true });
}

async function removeDirAsync(dirPath) {
  await fsp.rm(dirPath, { recursive: true, force: true });
}

async function listProjectFilesAsync(rootDir) {
  const result = [];

  async function walk(currentDir) {
    const entries = await fsp.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (isServiceEntry(entry.name)) continue;
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else {
        result.push(fullPath);
      }
    }
  }

  await walk(rootDir);
  return result;
}

async function clearProjectAsync(rootDir) {
  const entries = await fsp.readdir(rootDir, { withFileTypes: true });
  await Promise.all(
    entries.map(async (entry) => {
      if (isServiceEntry(entry.name)) return;
      const fullPath = path.join(rootDir, entry.name);
      if (entry.isDirectory()) {
        await fsp.rm(fullPath, { recursive: true, force: true });
      } else {
        await fsp.rm(fullPath, { force: true });
      }
    }),
  );
}

module.exports = {
  writeFileSync,
  readFileSync,
  overwriteFileSync,
  clearFileSync,
  cleanNoiseInFileSync,
  copyFileSync,
  createDirSync,
  removeDirSync,
  listProjectFilesSync,
  clearProjectSync,
  writeFileAsync,
  readFileAsync,
  overwriteFileAsync,
  clearFileAsync,
  cleanNoiseInFileAsync,
  copyFileAsync,
  createDirAsync,
  removeDirAsync,
  listProjectFilesAsync,
  clearProjectAsync,
};

