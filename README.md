# Files Organiser Project

This is a simple Node.js utility that restores files from specific category folders in the user's `Downloads` directory back into `Downloads`.

## Project Structure

- `script.js` - Main script for restoring files from category folders to the `Downloads` folder.

## How `script.js` Works

- Uses built-in Node.js modules: `path`, `os`, `fs`, and `crypto`.
- Determines the current user's `Downloads` folder using `os.homedir()`.
- Defines a list of category folders: `Documents`, `Images`, and `Musics`.
- For each category folder, it reads all files and moves them back into the `Downloads` folder.
- If a folder is missing or an error occurs while reading it, the script logs an error message.

## Requirements

- Node.js installed.

## Usage

1. Clone the repository from GitHub or download the project folder.

2. Open a terminal in the project folder:
   ```bash
   cd "Node.js-Files-Organiser-Project"
   ```

3. Run the script:
   ```bash
   node script.js
   ```

4. The script will move files from `Documents`, `Images`, and `Musics` folders back into the `Downloads` directory.

## Notes

- The script is written for the user's default `Downloads` folder.
- It does not create missing folders; if a category folder is absent, it will log an error and continue.
- The `crypto` module is imported but not used in the current code.

## Improvements

- Add file-type based organization and more category mappings.
- Add support for creating missing category folders automatically.
- Add command-line options for custom source and target directories.
