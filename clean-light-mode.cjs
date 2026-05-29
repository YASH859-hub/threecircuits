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

      // Replace bg-tc-dark dark:bg-white text-white dark:text-black hover:bg-gray-100 variants
      content = content.replace(/bg-tc-dark dark:bg-white text-white dark:text-black font-semibold text-sm hover:bg-gray-100/g, 'bg-tc-dark dark:bg-white text-white dark:text-tc-dark font-semibold text-sm hover:opacity-90');
      
      // The CTA has bg-[url...] mix-blend-overlay
      content = content.replace(/mix-blend-screen/g, 'mix-blend-multiply dark:mix-blend-screen');

      // The border-white/5 -> border-black/5 dark:border-white/5
      content = content.replace(/border-tc-dark\/5 dark:border-white\/5/g, 'border-black/5 dark:border-white/5');
      content = content.replace(/border-white\/5/g, 'border-black/5 dark:border-white/5');
      
      // bg-white/[0.01] -> bg-black/[0.02] dark:bg-white/[0.01]
      content = content.replace(/bg-\[#fafafa\]\/\[0\.01\] dark:bg-white\/\[0\.01\]/g, 'bg-black/[0.01] dark:bg-white/[0.01]');
      
      // bg-white/[0.02] -> bg-white dark:bg-white/[0.02] -- but in light mode, let's use solid white for cards on offwhite bg
      content = content.replace(/bg-\[#fafafa\]\/\[0\.02\] dark:bg-white\/\[0\.02\]/g, 'bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none');

      // bg-tc-dark border border-tc-dark/10 dark:border-white/10
      content = content.replace(/bg-\[#fafafa\] dark:bg-tc-dark border border-tc-dark\/10 dark:border-white\/10/g, 'bg-white dark:bg-tc-dark border border-black/5 dark:border-white/10 shadow-sm dark:shadow-none');

      content = content.replace(/bg-\[#fafafa\]\/10 dark:bg-tc-blue\/10/g, 'bg-tc-blue/5 dark:bg-tc-blue/10');

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir('./src/components');
