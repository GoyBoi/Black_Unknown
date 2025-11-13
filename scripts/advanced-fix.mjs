#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';

// This script fixes files with malformed imports by reconstructing proper import structure
const reconstructImports = (content) => {
  // Split content into lines to analyze
  const lines = content.split('\n');
  
  // Identify different sections of the file
  const imports = new Set();
  const directives = [];
  const comments = [];
  const otherCodeLines = [];
  
  let inMultilineImport = false;
  let currentImport = '';
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('import ') && !trimmed.endsWith('{')) {
      // Single-line import
      imports.add(line);
    } else if (trimmed.startsWith('import {')) {
      // Start of multiline import
      inMultilineImport = true;
      currentImport = line;
    } else if (inMultilineImport) {
      // Continuing multiline import
      currentImport += '\n' + line;
      if (trimmed.endsWith('}')) {
        // End of multiline import
        imports.add(currentImport);
        inMultilineImport = false;
        currentImport = '';
      }
    } else if (trimmed === `'use client';` || trimmed === `"use client";` || 
               trimmed === `'use server';` || trimmed === `"use server";`) {
      // Special directives
      directives.push(line);
    } else if (trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('//')) {
      // Comments
      comments.push(line);
    } else if (!trimmed) {
      // Empty lines - we'll handle these strategically
      continue;
    } else {
      // Regular code
      otherCodeLines.push(line);
    }
  }
  
  // Reconstruct the file with proper structure
  const result = [];
  
  // Add imports first
  if (imports.size > 0) {
    for (const importLine of Array.from(imports).sort()) {
      result.push(importLine);
    }
    result.push(''); // Add a blank line after imports
  }
  
  // Add special directives next
  if (directives.length > 0) {
    result.push(...directives);
    result.push(''); // Add a blank line after directives
  }
  
  // Add comments next
  if (comments.length > 0) {
    result.push(...comments);
    result.push(''); // Add a blank line after comments
  }
  
  // Add the rest of the code
  result.push(...otherCodeLines);
  
  return result.join('\n');
};

// Fixes the specific syntax errors by reconstructing import structure properly
const advancedFix = (content) => {
  // The main issue is duplicate/malformed import statements
  // Try to extract all import statements properly
  
  let correctedContent = content;
  
  // First, let's fix the specific import structure by identifying and correcting patterns
  const lines = correctedContent.split('\n');
  const processedLines = [];
  const seenImports = new Set();
  let inImportBlock = false;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('import ')) {
      // Check if this is a duplicate
      const normalizedImport = trimmed.replace(/\s+/g, ' ');
      if (!seenImports.has(normalizedImport)) {
        seenImports.add(normalizedImport);
        processedLines.push(line);
      }
    } else if (trimmed === `'use client';` || trimmed === `"use client";`) {
      // Special handling for use client directive
      if (!processedLines.includes(line)) {
        processedLines.push(line);
      }
    } else {
      // Regular code line
      processedLines.push(line);
    }
  }
  
  correctedContent = processedLines.join('\n');
  
  // Second pass: correct any remaining syntax issues
  // Ensure "use client" is at the top after imports
  const contentLines = correctedContent.split('\n');
  const imports = [];
  const directives = [];
  const otherLines = [];
  
  for (const line of contentLines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('import ')) {
      imports.push(line);
    } else if (trimmed === `'use client';` || trimmed === `"use client";`) {
      if (!directives.includes(line)) {
        directives.push(line);
      }
    } else {
      otherLines.push(line);
    }
  }
  
  return [...imports, ...directives, ...otherLines].join('\n');
};

// List of critical files that need fixing based on the build error
const filesToFix = [
  'src/app/auth/page.tsx',
  'src/app/mall/page.tsx',
  'src/app/shops/[id]/page.tsx',
  'src/app/shops/page.tsx',
  'src/components/footer.tsx',
  'src/components/navbar.tsx',  // Based on the error log but not in original list
  'src/components/product-card.tsx', // Based on error log
  'src/components/shop-card.tsx', // Based on error log
  'src/components/ui/accordion.tsx', // Based on error log
  'src/components/ui/alert-dialog.tsx', // Based on error log
  'src/components/ui/aspect-ratio.tsx', // Based on error log
  'src/components/ui/avatar.tsx', // Based on error log
  'src/components/ui/calendar.tsx', // Based on error log
  'src/components/ui/carousel.tsx', // Based on error log
  'src/components/ui/chart.tsx', // Based on error log
  'src/components/ui/checkbox.tsx', // Based on error log
  'src/components/ui/collapsible.tsx', // Based on error log
  'src/components/ui/command.tsx', // Based on error log
  'src/components/ui/context-menu.tsx', // Based on error log
  'src/components/ui/dialog.tsx', // Based on error log
  'src/components/ui/drawer.tsx', // Based on error log
  'src/components/ui/dropdown-menu.tsx', // Based on error log
  'src/components/ui/form.tsx', // Based on error log
  'src/components/ui/hover-card.tsx', // Based on error log
  'src/components/ui/input-otp.tsx', // Based on error log
  'src/components/ui/label.tsx', // Based on error log
  'src/components/ui/menubar.tsx', // Based on error log
  'src/components/ui/pagination.tsx', // Based on error log
  'src/components/ui/popover.tsx', // Based on error log
  'src/components/ui/progress.tsx', // Based on error log
  'src/components/ui/radio-group.tsx', // Based on error log
  'src/components/ui/resizable.tsx', // Based on error log
  'src/components/ui/scroll-area.tsx', // Based on error log
  'src/components/ui/select.tsx', // Based on error log
  'src/components/ui/separator.tsx', // Based on error log
  'src/components/ui/sheet.tsx', // Based on error log
  'src/components/ui/sidebar.tsx', // Based on error log
  'src/components/ui/slider.tsx', // Based on error log
  'src/components/ui/sonner.tsx', // Based on error log
  'src/components/ui/switch.tsx', // Based on error log
  'src/components/ui/table.tsx', // Based on error log
  'src/components/ui/tabs.tsx', // Based on error log
  'src/components/ui/toast.tsx', // Based on error log
  'src/components/ui/toaster.tsx', // Based on error log
  'src/components/ui/toggle-group.tsx', // Based on error log
  'src/components/ui/toggle.tsx', // Based on error log
  'src/components/ui/tooltip.tsx', // Based on error log
  'src/contexts/auth-context.tsx', // Based on error log
  'src/contexts/cart-context.tsx', // Based on error log
  'src/contexts/theme-context.tsx', // Based on error log
  'src/hooks/use-toast.ts', // Based on error log
];

const fixFiles = async () => {
  const projectRoot = process.cwd();
  
  for (const filePath of filesToFix) {
    try {
      const fullPath = path.join(projectRoot, filePath);
      
      // Check if file exists before trying to read
      try {
        await fs.access(fullPath);
      } catch {
        console.log(`⚠️  Skipping non-existent file: ${filePath}`);
        continue;
      }
      
      const content = await fs.readFile(fullPath, 'utf-8');
      
      // Apply the fix
      const fixedContent = advancedFix(content);
      
      // Write back the fixed content
      await fs.writeFile(fullPath, fixedContent, 'utf-8');
      console.log(`✅ Fixed: ${filePath}`);
    } catch (error) {
      console.error(`❌ Error fixing ${filePath}:`, error);
    }
  }
  
  console.log('\nThe files have been corrected to fix import syntax errors.');
  console.log('You can now run `npm run build` to verify the fixes.');
};

fixFiles().catch(console.error);