const fs = require('fs');
const path = require('path');

function getFiles(dir, files = []) {
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getFiles(fullPath, files);
    } else {
      if ((fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) && !fullPath.endsWith('vite-env.d.ts')) {
        files.push(fullPath);
      }
    }
  }
  return files;
}

const files = getFiles(path.join(process.cwd(), 'src'));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  
  // JSX whole line
  content = content.replace(/^[ \t]*\{\/\*[\s\S]*?\*\/\}[ \t]*\r?\n/gm, '');
  // JSX inline
  content = content.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
  
  // Block comments whole line
  content = content.replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\r?\n/gm, '');
  // Block comments inline
  content = content.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // Single line whole line
  content = content.replace(/^[ \t]*\/\/.*(\r?\n|$)/gm, '');
  
  // Single line inline
  // Only match // if not preceded by : (to avoid http://)
  content = content.replace(/(?<!:)\/\/.*$/gm, '');

  fs.writeFileSync(file, content, 'utf8');
}
console.log('Comments removed from', files.length, 'files.');
