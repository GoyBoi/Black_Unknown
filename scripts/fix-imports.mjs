#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';

// This script fixes files with malformed imports caused by previous sanitizer attempts

const fixMalformedImports = (content) => {
  // Split content into lines
  const lines = content.split('\n');
  const fixedLines = [];
  const importLines = [];
  const otherLines = [];
  
  let inImportSection = false;
  let potentialDuplicate = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    if (trimmed.startsWith('import ')) {
      // Check if this is a duplicate of the previous import line
      if (importLines.length > 0 && importLines[importLines.length - 1].trim() === trimmed) {
        // Skip duplicate
        continue;
      }
      importLines.push(line);
    } else {
      // Not an import, add to other lines
      otherLines.push(line);
    }
  }
  
  // Now put it back together with imports at the top
  return [...importLines, ...otherLines].join('\n');
};

// List of files that need fixing based on the build error
const filesToFix = [
  'src/app/auth/page.tsx',
  'src/app/mall/page.tsx',
  'src/app/shops/[id]/page.tsx',
  'src/app/shops/page.tsx',
  'src/components/footer.tsx',
];

const fixFiles = async () => {
  const projectRoot = process.cwd();
  
  for (const filePath of filesToFix) {
    try {
      const fullPath = path.join(projectRoot, filePath);
      const content = await fs.readFile(fullPath, 'utf-8');
      
      // Apply fixes
      const fixedContent = fixMalformedImports(content);
      
      // Write back the fixed content
      await fs.writeFile(fullPath, fixedContent, 'utf-8');
      console.log(`✅ Fixed: ${filePath}`);
    } catch (error) {
      console.error(`❌ Error fixing ${filePath}:`, error);
    }
  }
};

fixFiles().catch(console.error);