# Folder Info

A lightweight Node.js CLI tool that displays information about a given folder, such as the number of files, subdirectories, and other entries it contains.

## Features

- Scans any local folder and reports:
  - Folder name
  - Parent directory path
  - Number of files
  - Number of subfolders
  - Number of other entries (symlinks, sockets, etc.)
- Falls back to the current working directory when no path is provided
- Built with Node.js native modules — zero runtime dependencies
- Written in ESM (`import`) syntax

## Prerequisites

- [Node.js](https://nodejs.org/) v14.18+ (or v16+ recommended) — uses top-level `await` and native ES modules

## Installation

```bash
git clone <repository-url>
cd folder-info
npm install
```

## Usage

```bash
npm start -- <folder-path>
```

If no path is provided, the current working directory is scanned:

```bash
npm start
```

### Example

```bash
npm start -- C:\Users\example\Documents
```

Output:

```text
Info
{
  Folder: 'Documents',
  Path: 'C:\\Users\\example',
  Files: 12,
  Folders: 3,
  Undefined: 0
}
```

### Direct execution

```bash
node index.js /path/to/folder
```

### Development (auto-reload)

```bash
npm run dev
```

## Project Structure

```
folder-info/
├── index.js      # CLI entry point
├── package.json  # Project metadata and scripts
└── README.md
```

## Output Fields

| Field      | Description                                  |
| ---------- | -------------------------------------------- |
| `Folder`   | Name of the scanned folder                   |
| `Path`     | Parent directory path                        |
| `Files`    | Number of regular files in the folder        |
| `Folders`  | Number of subdirectories in the folder       |
| `Undefined`| Number of other entries (e.g. symlinks)      |

## License

ISC — see the `package.json` for details.
