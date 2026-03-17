/**
 * Force Logo Refresh Script
 * Run this script to add cache-busting version to all logo references
 */

const fs = require('fs');
const path = require('path');

// Generate version timestamp
const version = Date.now();
const oldPattern = /src="\/logo\.png"/g;
const newPattern = `src="/logo.png?v=${version}"`;

const oldPatternAlt = /href="\/logo\.png"/g;
const newPatternAlt = `href="/logo.png?v=${version}"`;

// Files to update
const filesToUpdate = [
  'src/App.tsx',
  'src/pages/Login/Login.3d.old.tsx',
  'src/pages/Login/AnimatedLogin.tsx',
  'src/components/ComprehensivePatientList.tsx',
  'src/components/billing/IPDBillingModule.tsx',
  'src/components/receipts/ReceiptTemplate.tsx',
  'src/components/Receipt.tsx',
  'src/config/hospitals.ts',
  'index.html'
];

console.log('🔄 Updating logo references with cache-busting version...\n');

filesToUpdate.forEach(file => {
  const filePath = path.join(__dirname, file);

  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Remove old version parameters
    content = content.replace(/\/logo\.png\?v=\d+/g, '/logo.png');

    // Add new version parameter
    content = content.replace(oldPattern, newPattern);
    content = content.replace(oldPatternAlt, newPatternAlt);

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated: ${file}`);
  } else {
    console.log(`⚠️  Not found: ${file}`);
  }
});

console.log(`\n✨ Logo references updated with version: ${version}`);
console.log('🔄 Restart your dev server to see the new logo!');
