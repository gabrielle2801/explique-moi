import * as fs from 'fs';
import * as path from 'path';

function walkDir(dir: string, callback: (path: string) => void) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      if (dirPath.endsWith('.ts') || dirPath.endsWith('.tsx') || dirPath.endsWith('.json')) {
        callback(dirPath);
      }
    }
  });
}

function fixFile(filePath: string) {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Replace exact string literal "technologie" or 'technologie' or `technologie`
  // Ensures it doesn't match "technologies" because the quote must immediately follow
  // \1 is backreference to the quote
  const regex = /(['\"\`])technologie\1/g;
  
  if (regex.test(content)) {
    const newContent = content.replace(regex, "$1technologies$1");
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`[FIXED] ${filePath}`);
  }
}

// 1. Fix src directory
walkDir('./src', fixFile);

// 2. Fix scripts directory
walkDir('./scripts', fixFile);

// 3. Fix aliases if needed
const aliasPath = './src/lib/engine/aliases.ts';
if (fs.existsSync(aliasPath)) {
  let content = fs.readFileSync(aliasPath, 'utf-8');
  if (!content.includes('technologie')) {
     console.log("No alias in aliases.ts needed manually if we already fixed literal strings.");
  }
}
