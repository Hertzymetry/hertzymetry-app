const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  content = content.replace(/'\.\.\/\.\.\/components\/Card'/g, "'../../components/shared/Card'");
  content = content.replace(/'\.\.\/\.\.\/components\/Header'/g, "'../../components/shared/Header'");
  content = content.replace(/'\.\.\/\.\.\/components\/StatusBadge'/g, "'../../components/shared/StatusBadge'");
  content = content.replace(/'\.\.\/\.\.\/components\/ToastManager'/g, "'../../components/shared/ToastManager'");
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.js')) {
      replaceInFile(fullPath);
    }
  }
}

walk('d:/Startup/hertzymetry-app/src/features');

// Also update AppNavigator
let appNavPath = 'd:/Startup/hertzymetry-app/src/navigation/AppNavigator.js';
let navContent = fs.readFileSync(appNavPath, 'utf8');
navContent = navContent.replace(/'\.\.\/components\/Header'/g, "'../components/shared/Header'");
fs.writeFileSync(appNavPath, navContent, 'utf8');
console.log('Updated AppNavigator.js');

// Also update App.js
let appJsPath = 'd:/Startup/hertzymetry-app/App.js';
let appJsContent = fs.readFileSync(appJsPath, 'utf8');
appJsContent = appJsContent.replace(/'\.\/src\/components\/ToastManager'/g, "'./src/components/shared/ToastManager'");
fs.writeFileSync(appJsPath, appJsContent, 'utf8');
console.log('Updated App.js');
