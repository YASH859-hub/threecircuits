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

      // The messy strings look like:
      // border-tc-dark/10 dark:border-tc-dark/10 dark:border-white/10
      content = content.replace(/border-tc-dark\/([0-9]+)(\s+dark:border-tc-dark\/[0-9]+)+/g, 'border-tc-dark/$1');
      content = content.replace(/border-tc-dark(\s+dark:border-tc-dark)+/g, 'border-tc-dark');

      content = content.replace(/text-tc-dark\/([0-9]+)(\s+dark:text-tc-dark\/[0-9]+)+/g, 'text-tc-dark/$1');
      content = content.replace(/text-tc-dark(\s+dark:text-tc-dark)+/g, 'text-tc-dark');

      content = content.replace(/bg-\[#fafafa\]\/([0-9]+)(\s+dark:bg-\[#fafafa\]\/[0-9]+)+/g, 'bg-[#fafafa]/$1');
      content = content.replace(/bg-\[#fafafa\](\s+dark:bg-\[#fafafa\])+/g, 'bg-[#fafafa]');

      content = content.replace(/from-tc-dark\/([0-9]+)(\s+dark:from-tc-dark\/[0-9]+)+/g, 'from-tc-dark/$1');
      content = content.replace(/from-tc-dark(\s+dark:from-tc-dark)+/g, 'from-tc-dark');

      content = content.replace(/to-tc-dark\/([0-9]+)(\s+dark:to-tc-dark\/[0-9]+)+/g, 'to-tc-dark/$1');
      content = content.replace(/to-tc-dark(\s+dark:to-tc-dark)+/g, 'to-tc-dark');

      // Also there's weird things like:
      // dark:bg-white dark:text-tc-dark dark:text-white dark:text-white dark:text-black
      // Let's just fix the solid button background: 
      // replace everything after bg-[#fafafa] dark:bg-tc-dark text-tc-dark ... hover:bg-gray-100
      // with standard tailwind:
      content = content.replace(/bg-\[#fafafa\].*?text-black/g, 'bg-tc-dark dark:bg-white text-white dark:text-black');
      content = content.replace(/text-tc-dark dark:text-tc-dark dark:text-white/g, 'text-tc-dark dark:text-white');
      content = content.replace(/bg-\[#fafafa\] dark:bg-\[#fafafa\] dark:bg-tc-dark/g, 'bg-[#fafafa] dark:bg-tc-dark');
      content = content.replace(/bg-\[#fafafa\]\/5 dark:bg-\[#fafafa\]\/5 dark:bg-tc-dark\/5 dark:bg-\[#fafafa\]\/5 dark:bg-tc-dark\/5 dark:bg-white\/5/g, 'bg-tc-dark/5 dark:bg-white/5');

      // some other cleanups
      content = content.replace(/dark:text-white dark:text-white/g, 'dark:text-white');
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir('./src/components');
processDir('./src');
