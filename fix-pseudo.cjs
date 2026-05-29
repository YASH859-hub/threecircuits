const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') && !fullPath.includes('ThemeProvider') && !fullPath.includes('ThemeToggle')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      // Fixing pseudo-class modifiers lost in translation
      content = content.replace(/hover:text-tc-dark dark:text-white/g, 'hover:text-tc-dark dark:hover:text-white');
      content = content.replace(/group-hover:text-tc-dark\/([0-9]+) dark:text-white\/([0-9]+)/g, 'group-hover:text-tc-dark/$1 dark:group-hover:text-white/$2');
      content = content.replace(/group-hover:text-tc-dark dark:text-white/g, 'group-hover:text-tc-dark dark:group-hover:text-white');
      
      content = content.replace(/hover:bg-tc-dark\/([0-9]+) dark:bg-white\/([0-9]+)/g, 'hover:bg-tc-dark/$1 dark:hover:bg-white/$2');
      content = content.replace(/hover:bg-tc-dark dark:bg-white/g, 'hover:bg-tc-dark dark:hover:bg-white');
      
      content = content.replace(/focus:border-tc-dark dark:border-white/g, 'focus:border-tc-dark dark:focus:border-white');

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir('./src/components');
processDir('./src');
