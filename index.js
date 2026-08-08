// "use strict";

import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const info = {
  Folder: null,
  Path: null,
  Files: 0,
  Folders: 0,
  Undefined: 0
};

const folderPath = process.argv[2] || process.cwd();

if (!folderPath) {
  throw new Error("Please provide valid folder path to get folder info");
}

info.Folder = path.basename(folderPath);
info.Path = path.dirname(folderPath);

try {
  const entries = await fs.readdir(folderPath, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isFile()) {
      info.Files += 1;
    } else if (entry.isDirectory()) {
      info.Folders += 1;
    } else {
      info.Undefined += 1;
    }
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

console.log("Info");
console.log(info);