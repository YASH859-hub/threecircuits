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

      content = content.replace(/bg-tc-dark\/\[0\.02\] dark:bg-tc-dark\/\[0\.02\] dark:bg-white\/\[0\.02\]/g, 'bg-white dark:bg-white/[0.02] shadow-[0_2px_10px_rgba(0,0,0,0.02)] dark:shadow-none');
      content = content.replace(/border border-black\/5 dark:border-black\/5 dark:border-white\/5/g, 'border border-black/5 dark:border-white/5');
      content = content.replace(/bg-[#fafafa]/g, 'bg-white');

      // Trust.tsx and Process.tsx artifacts
      content = content.replace(/bg-tc-dark\/\[0\.01\] dark:bg-tc-dark\/\[0\.01\] dark:bg-white\/\[0\.01\]/g, 'bg-black/[0.01] dark:bg-white/[0.01]');
      
      // Fix background of testamonial cards 
      content = content.replace(/bg-white dark:bg-tc-dark/g, 'bg-white dark:bg-tc-dark shadow-[0_2px_10px_rgba(0,0,0,0.02)] dark:shadow-none');
      // Wait we already added shadow above possibly, let's be careful.

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir('./src/components');
