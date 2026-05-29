const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      content = content.replace(/bg-\[#fafafa\]/g, 'bg-white');
      content = content.replace(/border-black\/5 dark:border-black\/5 dark:border-white\/5/g, 'border-black/5 dark:border-white/5');
      content = content.replace(/border-black\/5 dark:border-black\/5 dark:border-white\/10/g, 'border-black/5 dark:border-white/10');
      
      content = content.replace(/text-tc-dark\/50 dark:text-tc-dark\/50 dark:text-white\/50/g, 'text-tc-dark/50 dark:text-white/50');
      
      // text-white on the blue CTA button looks better even in light mode
      // "bg-tc-blue text-tc-dark dark:text-white" -> "bg-tc-blue text-white"
      content = content.replace(/bg-tc-blue text-tc-dark dark:text-white/g, 'bg-tc-blue text-white');
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir('./src/components');
processDir('./src');
