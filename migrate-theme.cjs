const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') && !fullPath.includes('ThemeProvider')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      // Manual pre-replacements
      content = content.replace(/bg-white text-black/g, 'bg-tc-dark text-white dark:bg-white dark:text-black');
      content = content.replace(/selection:bg-tc-blue selection:text-white/g, 'selection:bg-tc-blue selection:text-white dark:selection:bg-tc-blue dark:selection:text-white');

      content = content.replace(/text-white\/([0-9]+)/g, 'text-tc-dark/$1 dark:text-white/$1');
      content = content.replace(/text-white(?!\/)/g, 'text-tc-dark dark:text-white');
      
      content = content.replace(/bg-white\/([0-9]+)/g, 'bg-tc-dark/$1 dark:bg-white/$1');
      content = content.replace(/bg-white\/\[([0-9.]+)\]/g, 'bg-tc-dark/[$1] dark:bg-white/[$1]');
      
      content = content.replace(/border-white\/([0-9]+)/g, 'border-tc-dark/$1 dark:border-white/$1');
      content = content.replace(/border-white(?!\/)/g, 'border-tc-dark dark:border-white');

      content = content.replace(/from-white\/([0-9]+)/g, 'from-tc-dark/$1 dark:from-white/$1');
      content = content.replace(/from-white(?!\/)/g, 'from-tc-dark dark:from-white');
      
      content = content.replace(/to-white\/([0-9]+)/g, 'to-tc-dark/$1 dark:to-white/$1');
      content = content.replace(/to-white(?!\/)/g, 'to-tc-dark dark:to-white');

      content = content.replace(/text-black/g, 'text-white dark:text-black');

      content = content.replace(/bg-tc-dark(?!\/)/g, 'bg-[#fafafa] dark:bg-tc-dark');
      content = content.replace(/bg-tc-dark\/([0-9]+)/g, 'bg-[#fafafa]/$1 dark:bg-tc-dark/$1');

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir('./src/components');
processDir('./src');
