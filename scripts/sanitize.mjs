#!/usr/bin/env node

import fs from 'fs/promises';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';
import { glob } from 'glob';

// Ensure debug directory exists
const ensureDebugDir = (projectRoot) => {
  const debugDir = path.join(projectRoot, 'debug', 'reports');
  if (!existsSync(debugDir)) {
    mkdirSync(debugDir, { recursive: true });
  }
  return debugDir;
};

// Find all relevant files
const findFiles = (projectRoot) => {
  const targetDirs = ['app', 'components', 'hooks', 'lib', 'contexts'];
  const fileExtensions = ['.ts', '.tsx', '.js', '.jsx'];
  
  const patterns = targetDirs.map(dir => 
    path.join(projectRoot, 'src', dir, '**/*.{ts,tsx,js,jsx}')
  );
  
  const allFiles = [];
  for (const pattern of patterns) {
    const files = glob.sync(pattern, { 
      ignore: ['**/node_modules/**', '**/dist/**', '**/.next/**', '**/build/**'] 
    });
    allFiles.push(...files);
  }
  
  // Filter only files with target extensions
  return allFiles.filter(file => 
    fileExtensions.some(ext => file.endsWith(ext))
  );
};

// Remove duplicate imports only, without reordering
const removeDuplicateImports = (content) => {
  const lines = content.split('\n');
  const seenImports = new Set();
  const newLines = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('import ')) {
      // Use the full import line as a key to identify duplicates
      if (!seenImports.has(trimmed)) {
        seenImports.add(trimmed);
        newLines.push(line);
      }
    } else {
      // Not an import, add it to the result
      newLines.push(line);
    }
  }
  
  return newLines.join('\n');
};

// Fix module aliasing issues only
const fixAliasing = (content) => {
  // Replace relative imports with absolute aliases where appropriate
  return content
    // Replace relative imports to components (../components, ../../components, etc.)
    .replace(/from\s+['"](\.\.\/)+components/g, "from '@/components")
    .replace(/from\s+['"](\.\.\/)+lib/g, "from '@/lib")
    .replace(/from\s+['"](\.\.\/)+hooks/g, "from '@/hooks")
    .replace(/from\s+['"](\.\.\/)+contexts/g, "from '@/contexts")
    .replace(/from\s+['"](\.\.\/)+utils/g, "from '@/utils");
};

// Generate and save report
const generateReport = async (debugDir, report) => {
  const reportContent = `# Codebase Sanitizer Cleanup Report

**Generated:** ${report.timestamp}

## Summary
- **Total Files Scanned:** ${report.totalFilesScanned}
- **Files Cleaned:** ${report.filesCleaned}
- **Duplicate Imports Removed:** ${report.totalDuplicateImportsRemoved}

## Recommendations
1. Review all changes carefully before committing
2. Run tests to ensure no functionality was broken
3. Verify all imports are still working as expected
`;

  const reportPath = path.join(debugDir, 'sanitizer-cleanup.md');
  await fs.writeFile(reportPath, reportContent, 'utf-8');
};

// Main sanitization function
const sanitize = async () => {
  console.log('🚀 Starting codebase sanitization...');

  const projectRoot = process.cwd();
  const debugDir = ensureDebugDir(projectRoot);
  
  const startTime = Date.now();
  const report = {
    timestamp: new Date().toISOString(),
    totalFilesScanned: 0,
    filesCleaned: 0,
    totalDuplicateImportsRemoved: 0
  };

  // Find all relevant files
  const files = findFiles(projectRoot);
  report.totalFilesScanned = files.length;
  console.log(`🔍 Found ${files.length} files to sanitize`);

  // Process each file
  for (const filePath of files) {
    try {
      const originalContent = await fs.readFile(filePath, 'utf-8');
      let sanitizedContent = originalContent;
      
      // Get original import count
      const originalImportLines = originalContent.split('\n').filter(line => line.trim().startsWith('import '));
      const originalImportCount = originalImportLines.length;

      // 1. Remove duplicate imports only
      sanitizedContent = removeDuplicateImports(sanitizedContent);
      const newImportLines = sanitizedContent.split('\n').filter(line => line.trim().startsWith('import '));
      const newImportCount = newImportLines.length;
      const duplicateImportsRemoved = originalImportCount - newImportCount;

      // 2. Fix module aliasing issues
      sanitizedContent = fixAliasing(sanitizedContent);

      // Update report totals
      report.totalDuplicateImportsRemoved += duplicateImportsRemoved;

      // Write sanitized content back to file if changes were made
      if (sanitizedContent !== originalContent) {
        await fs.writeFile(filePath, sanitizedContent, 'utf-8');
        report.filesCleaned++;
        console.log(`📝 Sanitized: ${filePath}`);
      }
    } catch (error) {
      console.error(`⚠️ Error processing file ${filePath}:`, error);
    }
  }

  // Generate and save report
  await generateReport(debugDir, report);
  
  const elapsed = Date.now() - startTime;
  console.log(`✅ Sanitization completed in ${elapsed}ms`);
  console.log(`📄 Report saved to ${path.join(debugDir, 'sanitizer-cleanup.md')}`);
};

// Run the sanitizer
sanitize().catch(error => {
  console.error('❌ Sanitization failed:', error);
  process.exit(1);
});